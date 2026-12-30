// ============================================================================
// iPPA - Sistema de Cocheras Independencia
// ----------------------------------------------------------------------------
// Diseño (anti-corrupción de datos):
//  - Única fuente de verdad: colección  cocheras_independencia/{id}  (1 doc por cochera).
//  - El guardado es una TRANSACCIÓN que lee el documento del servidor y le aplica
//    SOLO los campos que el usuario editó (dirty). Nunca se sube el estado local completo.
//  - Los inputs que el usuario está editando JAMÁS se pisan por snapshots remotos.
//  - La grilla no se reconstruye: se sincroniza campo por campo (no pierde foco ni texto).
//  - Si Firebase rechaza el guardado, se avisa con un error (no se guarda "localmente").
//  - Cada guardado registra el uid real del autor (updatedByUid) validado por las reglas.
// El módulo recibe sus dependencias por parámetro para poder probarse con el emulador.
// ============================================================================

export const COCHERAS_IDS = ["30", "33", "34", "35", "36"];
export const COCHERAS_COLLECTION = "cocheras_independencia";
const CACHE_KEY = "ippa_cocheras_independencia_v3";

const FIELDS = [
    { dom: "vehiculo", key: "vehiculo", label: "Vehículo", max: 120 },
    { dom: "patente", key: "patente", label: "Patente", max: 30, upper: true },
    { dom: "nombre", key: "nombreApellido", label: "Huésped", max: 120 },
    { dom: "depto", key: "departamento", label: "Depto", max: 30 },
    { dom: "checkout", key: "fechaCheckout", label: "Check-out", max: 30 }
];

function cleanField(field, value) {
    let v = String(value ?? "").trim().slice(0, field.max);
    if (field.upper) v = v.toUpperCase();
    return v;
}

export function blankRecord(id) {
    return {
        id: String(id),
        numero: parseInt(id, 10),
        vehiculo: "",
        patente: "",
        nombreApellido: "",
        departamento: "",
        fechaCheckout: "",
        updatedAt: null,
        updatedBy: "",
        updatedByUid: ""
    };
}

export function normalizeRecord(id, raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const rec = blankRecord(id);
    FIELDS.forEach((f) => { rec[f.key] = cleanField(f, src[f.key]); });
    rec.updatedAt = typeof src.updatedAt === "string" && src.updatedAt ? src.updatedAt : null;
    rec.updatedBy = String(src.updatedBy || "").slice(0, 100);
    rec.updatedByUid = String(src.updatedByUid || "").slice(0, 128);
    return rec;
}

// Documento exacto que se envía a Firestore (coincide con isValidCochera en firestore.rules)
export function toWireRecord(rec) {
    return {
        id: String(rec.id),
        numero: parseInt(rec.id, 10),
        vehiculo: rec.vehiculo,
        patente: rec.patente,
        nombreApellido: rec.nombreApellido,
        departamento: rec.departamento,
        fechaCheckout: rec.fechaCheckout,
        updatedAt: rec.updatedAt,
        updatedBy: rec.updatedBy,
        updatedByUid: rec.updatedByUid
    };
}

export function hasContent(rec) {
    return Boolean(
        (rec?.vehiculo || "").trim() ||
        (rec?.patente || "").trim() ||
        (rec?.nombreApellido || "").trim()
    );
}

export function diffRecords(prev, next) {
    const out = [];
    FIELDS.forEach((f) => {
        const from = String(prev?.[f.key] || "").trim();
        const to = String(next?.[f.key] || "").trim();
        if (from !== to) out.push({ key: f.key, label: f.label, from, to });
    });
    return out;
}

function describeDiff(id, diffs) {
    return `Cochera ${id} (${diffs.map((d) => `${d.label}: "${d.from || "-"}" → "${d.to || "-"}"`).join(" | ")})`;
}

export function createCocherasSystem(deps) {
    const {
        db,
        firestore,            // { doc, collection, onSnapshot, runTransaction }
        getActor,             // () => ({ name, uid }) | null
        logActivity = async () => {},
        toast = () => {},
        escapeHtml = (s) => String(s ?? ""),
        readLegacy = null,    // async () => objeto del doc legado users/cocheras_independencia | null
        storage = (typeof localStorage !== "undefined" ? localStorage : null),
        confirmFn = (msg) => (typeof confirm === "function" ? confirm(msg) : true)
    } = deps;
    const doc = deps.document || (typeof document !== "undefined" ? document : null);
    const { doc: fsDoc, collection: fsCollection, onSnapshot, runTransaction } = firestore;

    const data = {};
    COCHERAS_IDS.forEach((id) => { data[id] = blankRecord(id); });
    let unsubscribe = null;
    let legacyChecked = false;

    // ---------------------------------------------------------------- caché local
    function loadCache() {
        try {
            const raw = storage && storage.getItem(CACHE_KEY);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            COCHERAS_IDS.forEach((id) => {
                if (parsed && parsed[id]) data[id] = normalizeRecord(id, parsed[id]);
            });
        } catch (e) { /* caché inválido: se ignora */ }
    }

    function writeCache() {
        try { storage && storage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) { /* sin espacio */ }
    }

    // ---------------------------------------------------------------- DOM helpers
    const byId = (id) => (doc ? doc.getElementById(id) : null);
    const inputId = (prefix, field, id) => `${prefix}cochera-${field.dom}-${id}`;
    const PREFIXES = ["", "emb-"];

    function setBadge(isOnline) {
        const pill = byId("cocheras-sync-pill");
        const text = byId("cocheras-sync-text");
        if (pill && text) {
            pill.classList.toggle("is-offline", !isOnline);
            text.textContent = isOnline ? "Sincronizado" : "Sin conexión";
        }
    }

    function updateTabBadge() {
        const badge = byId("cocheras-tab-badge");
        if (!badge) return;
        const total = COCHERAS_IDS.length;
        const occupied = COCHERAS_IDS.filter((id) => hasContent(data[id])).length;
        if (occupied === 0) {
            badge.textContent = `${total} Libres`;
            badge.classList.remove("has-occupied");
        } else {
            badge.textContent = `${occupied}/${total} Ocupadas`;
            badge.classList.add("has-occupied");
        }
    }

    function formatMeta(rec) {
        let when = "Sin registros previos";
        if (rec?.updatedAt) {
            const d = new Date(rec.updatedAt);
            when = isNaN(d.getTime())
                ? String(rec.updatedAt)
                : d.toLocaleString("es-AR", { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" });
        }
        const by = rec?.updatedBy ? ` por ${rec.updatedBy}` : "";
        return `🕒 ${when}${by}`;
    }

    function cardHtml(id, rec, prefix) {
        const occupied = hasContent(rec);
        const inp = (f, type, cls, ph, flex) => `
                    <div class="cochera-field-group"${flex ? ` style="flex: ${flex};"` : ""}>
                        <label for="${prefix}cochera-${f.dom}-${id}">${f.label2 || f.label}</label>
                        <input type="${type}" id="${prefix}cochera-${f.dom}-${id}" data-cochera="${id}" data-field="${f.dom}" class="cochera-input${cls}" autocomplete="off" placeholder="${ph}" value="${escapeHtml(rec[f.key] || "")}">
                    </div>`;
        const [fVeh, fPat, fNom, fDep, fChk] = FIELDS;
        return `
        <div class="cochera-card ${occupied ? "is-occupied" : "is-free"}" id="${prefix}cochera-card-${id}">
            <div class="cochera-card-header">
                <div class="cochera-card-title">
                    <span class="cochera-num-badge">#${id}</span>
                    <span class="cochera-card-name">Cochera ${id}</span>
                </div>
                <div class="cochera-card-status"></div>
            </div>
            <div class="cochera-card-body">
                ${inp(fVeh, "text", "", "Ej: Toyota Corolla blanco")}
                ${inp(fPat, "text", " cochera-input-patente", "Ej: AF 123 CD")}
                ${inp({ ...fNom, label2: "Nombre y Apellido" }, "text", "", "Huésped titular")}
                <div class="cochera-field-row">
                    ${inp({ ...fDep, label2: "Departamento" }, "text", "", "Ej: 14D", "1")}
                    ${inp({ ...fChk, label2: "Fecha de Check Out" }, "date", " cochera-input-date", "", "1.3")}
                </div>
            </div>
            <div class="cochera-card-footer">
                <div class="cochera-meta-info"></div>
                <div class="cochera-card-actions">
                    <button type="button" class="cochera-action-btn-clear" data-action="clear" data-cochera="${id}" title="Liberar cochera"${occupied ? "" : " hidden"}>Liberar</button>
                    <button type="button" class="cochera-action-btn-save" data-action="save" data-cochera="${id}" title="Guardar cambios de cochera ${id}">💾 Guardar</button>
                </div>
            </div>
        </div>`;
    }

    // Actualiza estado visual (ocupada/libre, meta, botón liberar) sin tocar los inputs
    function refreshCardChrome(id, prefix) {
        const card = byId(`${prefix}cochera-card-${id}`);
        if (!card) return;
        const rec = data[id];
        const occupied = hasContent(rec);
        card.classList.toggle("is-occupied", occupied);
        card.classList.toggle("is-free", !occupied);
        const status = card.querySelector(".cochera-card-status");
        if (status) {
            status.innerHTML = occupied
                ? '<span class="cochera-status-badge status-occupied"><span class="status-dot red"></span> Ocupada</span>'
                : '<span class="cochera-status-badge status-free"><span class="status-dot green"></span> Libre</span>';
        }
        const meta = card.querySelector(".cochera-meta-info");
        if (meta) {
            const text = formatMeta(rec);
            meta.textContent = text;
            meta.title = text;
        }
        const clearBtn = card.querySelector('[data-action="clear"]');
        if (clearBtn) clearBtn.hidden = !occupied;
    }

    // Copia datos -> inputs SOLO si el usuario no los está editando
    function syncInputs(prefix) {
        COCHERAS_IDS.forEach((id) => {
            FIELDS.forEach((f) => {
                const input = byId(inputId(prefix, f, id));
                if (!input) return;
                if (input.dataset.dirty === "true") return;
                const next = data[id][f.key] || "";
                if (input.value !== next) input.value = next;
            });
            refreshCardChrome(id, prefix);
        });
    }

    function attachCardListeners(container, prefix) {
        COCHERAS_IDS.forEach((id) => {
            const card = container.querySelector(`[id="${prefix}cochera-card-${id}"]`);
            if (!card) return;
            card.querySelectorAll("input.cochera-input").forEach((input) => {
                input.dataset.dirty = "false";
                input.addEventListener("input", () => {
                    if (input.dataset.field === "patente") {
                        const s = input.selectionStart, e = input.selectionEnd;
                        const upper = input.value.toUpperCase();
                        if (input.value !== upper) {
                            input.value = upper;
                            try { input.setSelectionRange(s, e); } catch (err) { /* tipo sin selección */ }
                        }
                    }
                    input.dataset.dirty = "true";
                });
                input.addEventListener("keydown", (ev) => {
                    if (ev.key === "Enter") {
                        ev.preventDefault();
                        saveCochera(id, prefix);
                    }
                });
            });
            const saveBtn = card.querySelector('[data-action="save"]');
            if (saveBtn) saveBtn.addEventListener("click", () => saveCochera(id, prefix));
            const clearBtn = card.querySelector('[data-action="clear"]');
            if (clearBtn) clearBtn.addEventListener("click", () => clearCochera(id, prefix));
        });
    }

    function renderGrid(container, prefix = "") {
        if (!container) return;
        const complete = COCHERAS_IDS.every((id) => container.querySelector(`[id="${prefix}cochera-card-${id}"]`));
        if (complete) {
            syncInputs(prefix);
            return;
        }
        container.innerHTML = COCHERAS_IDS.map((id) => cardHtml(id, data[id], prefix)).join("");
        attachCardListeners(container, prefix);
        COCHERAS_IDS.forEach((id) => refreshCardChrome(id, prefix));
    }

    function renderAll() {
        updateTabBadge();
        const drawer = byId("cocheras-grid-container");
        if (drawer) renderGrid(drawer, "");
        const embedded = byId("cocheras-embedded-grid");
        if (embedded) renderGrid(embedded, "emb-");
    }

    // ---------------------------------------------------------------- edición (dirty)
    function collectEdits(id, prefix) {
        const edits = {};
        const order = [prefix, ...PREFIXES.filter((p) => p !== prefix)];
        FIELDS.forEach((f) => {
            for (const p of order) {
                const input = byId(inputId(p, f, id));
                if (input && input.dataset.dirty === "true") {
                    edits[f.key] = cleanField(f, input.value);
                    break;
                }
            }
        });
        return edits;
    }

    // Marca como limpios los inputs cuyo valor coincide con lo ya guardado
    function settleDirty(id, savedRecord) {
        PREFIXES.forEach((p) => {
            FIELDS.forEach((f) => {
                const input = byId(inputId(p, f, id));
                if (input && input.dataset.dirty === "true" && cleanField(f, input.value) === savedRecord[f.key]) {
                    input.dataset.dirty = "false";
                }
            });
        });
    }

    function discardDirty(id) {
        PREFIXES.forEach((p) => {
            FIELDS.forEach((f) => {
                const input = byId(inputId(p, f, id));
                if (input) input.dataset.dirty = "false";
            });
        });
    }

    // ---------------------------------------------------------------- guardado
    function requireActor() {
        const actor = getActor && getActor();
        if (!actor || !actor.uid) {
            toast("Iniciá sesión con una cuenta activa para modificar cocheras");
            return null;
        }
        return { name: String(actor.name || "Usuario").slice(0, 100), uid: String(actor.uid).slice(0, 128) };
    }

    async function writeRecord(id, mutate) {
        return runTransaction(db, async (tx) => {
            const ref = fsDoc(db, COCHERAS_COLLECTION, id);
            const snap = await tx.get(ref);
            const prev = snap.exists() ? normalizeRecord(id, snap.data()) : blankRecord(id);
            const next = mutate(prev);
            if (!next) return { prev, next: null };
            tx.set(ref, toWireRecord(next));
            return { prev, next };
        });
    }

    async function saveCochera(id, prefix = "", opts = {}) {
        id = String(id);
        if (!COCHERAS_IDS.includes(id)) return { ok: false, changed: false };
        const edits = collectEdits(id, prefix);
        if (Object.keys(edits).length === 0) {
            if (!opts.quiet) toast(`Cochera ${id}: sin cambios`);
            return { ok: true, changed: false };
        }
        const actor = requireActor();
        if (!actor) return { ok: false, changed: false };

        let result;
        try {
            result = await writeRecord(id, (prev) => {
                const merged = { ...prev, ...edits };
                if (diffRecords(prev, merged).length === 0) return null; // nada cambió realmente
                return { ...merged, id, numero: parseInt(id, 10), updatedAt: new Date().toISOString(), updatedBy: actor.name, updatedByUid: actor.uid };
            });
        } catch (err) {
            console.warn(`Error guardando cochera ${id}:`, err);
            toast(`No se pudo guardar la cochera ${id}: ${err?.code || err?.message || "error"}`);
            setBadge(false);
            return { ok: false, changed: false, error: err };
        }

        if (!result.next) {
            // El servidor ya tenía exactamente estos valores
            data[id] = result.prev;
            discardDirty(id);
            writeCache();
            renderAll();
            if (!opts.quiet) toast(`Cochera ${id}: sin cambios`);
            return { ok: true, changed: false };
        }

        data[id] = result.next;
        settleDirty(id, result.next);
        writeCache();
        renderAll();
        setBadge(true);
        const diffs = diffRecords(result.prev, result.next);
        const detail = describeDiff(id, diffs);
        if (!opts.skipLog) await logActivity("Modificación de cochera", detail);
        if (!opts.quiet) toast(`Cochera ${id} guardada`);
        return { ok: true, changed: true, detail };
    }

    async function clearCochera(id, prefix = "") {
        id = String(id);
        if (!COCHERAS_IDS.includes(id)) return { ok: false };
        if (!confirmFn(`¿Estás seguro de que deseas liberar la Cochera ${id}? Se borrarán los datos del vehículo y huésped.`)) {
            return { ok: false, cancelled: true };
        }
        const actor = requireActor();
        if (!actor) return { ok: false };

        let result;
        try {
            result = await writeRecord(id, (prev) => ({
                ...blankRecord(id),
                updatedAt: new Date().toISOString(),
                updatedBy: actor.name,
                updatedByUid: actor.uid
            }));
        } catch (err) {
            console.warn(`Error liberando cochera ${id}:`, err);
            toast(`No se pudo liberar la cochera ${id}: ${err?.code || err?.message || "error"}`);
            setBadge(false);
            return { ok: false, error: err };
        }

        data[id] = result.next;
        discardDirty(id);
        PREFIXES.forEach((p) => FIELDS.forEach((f) => {
            const input = byId(inputId(p, f, id));
            if (input) input.value = "";
        }));
        writeCache();
        renderAll();
        setBadge(true);
        const p = result.prev;
        await logActivity(
            "Liberación de cochera",
            `Cochera ${id} liberada (antes: Huésped "${p.nombreApellido || "-"}", Vehículo "${p.vehiculo || "-"}", Patente "${p.patente || "-"}", Depto "${p.departamento || "-"}")`
        );
        toast(`Cochera ${id} liberada`);
        return { ok: true };
    }

    async function saveAllCocheras(prefix = "") {
        const pending = COCHERAS_IDS.filter((id) => Object.keys(collectEdits(id, prefix)).length > 0);
        if (pending.length === 0) {
            toast("No hay cambios para guardar");
            return { ok: true, saved: 0, failed: 0 };
        }
        toast("Guardando cocheras en Firebase...");
        const details = [];
        let failed = 0;
        for (const id of pending) {
            const r = await saveCochera(id, prefix, { skipLog: true, quiet: true });
            if (!r.ok) failed += 1;
            else if (r.changed) details.push(r.detail);
        }
        if (details.length > 0) await logActivity("Modificación masiva de cocheras", details.join(" || "));
        toast(failed === 0 ? "Cocheras guardadas en Firebase" : `Se guardaron ${pending.length - failed} y fallaron ${failed}`);
        return { ok: failed === 0, saved: details.length, failed };
    }

    // ---------------------------------------------------------------- sincronización
    async function migrateLegacy(existingIds) {
        if (!readLegacy) return;
        const missing = COCHERAS_IDS.filter((id) => !existingIds.has(id));
        if (missing.length === 0) return;
        let legacy;
        try { legacy = await readLegacy(); } catch (e) { return; }
        if (!legacy || typeof legacy !== "object") return;

        const candidates = {};
        try { if (legacy.cocherasMap) Object.assign(candidates, JSON.parse(legacy.cocherasMap)); } catch (e) { /* ignora */ }
        COCHERAS_IDS.forEach((id) => {
            if (legacy[id]) candidates[id] = legacy[id];
            else if (legacy[`cochera_${id}`]) candidates[id] = legacy[`cochera_${id}`];
        });

        const actor = getActor && getActor();
        if (!actor || !actor.uid) return;
        const migrated = [];
        for (const id of missing) {
            const cand = normalizeRecord(id, candidates[id]);
            if (!hasContent(cand)) continue;
            try {
                const res = await runTransaction(db, async (tx) => {
                    const ref = fsDoc(db, COCHERAS_COLLECTION, id);
                    const snap = await tx.get(ref);
                    if (snap.exists()) return null; // alguien ya lo creó: no se pisa
                    const rec = {
                        ...cand,
                        updatedAt: cand.updatedAt || new Date().toISOString(),
                        updatedBy: cand.updatedBy || "Migración",
                        updatedByUid: String(actor.uid)
                    };
                    tx.set(ref, toWireRecord(rec));
                    return rec;
                });
                if (res) migrated.push(id);
            } catch (e) { /* sin permisos: se ignora */ }
        }
        if (migrated.length > 0) {
            await logActivity("Migración de cocheras", `Se recuperaron las cocheras ${migrated.join(", ")} desde el documento legado users/cocheras_independencia.`);
        }
    }

    function startListening() {
        if (unsubscribe) return;
        loadCache();
        renderAll();
        try {
            unsubscribe = onSnapshot(
                fsCollection(db, COCHERAS_COLLECTION),
                (snapshot) => {
                    const fromCache = Boolean(snapshot.metadata && snapshot.metadata.fromCache);
                    const seen = new Set();
                    snapshot.forEach((d) => {
                        if (COCHERAS_IDS.includes(d.id)) {
                            seen.add(d.id);
                            data[d.id] = normalizeRecord(d.id, d.data());
                        }
                    });
                    if (!fromCache) {
                        COCHERAS_IDS.forEach((id) => { if (!seen.has(id)) data[id] = blankRecord(id); });
                    }
                    writeCache();
                    renderAll();
                    setBadge(!fromCache);
                    if (!fromCache && !legacyChecked) {
                        legacyChecked = true;
                        migrateLegacy(seen);
                    }
                },
                (err) => {
                    console.warn("Error en listener de cocheras:", err);
                    setBadge(false);
                }
            );
        } catch (e) {
            console.error("No se pudo iniciar la escucha de cocheras:", e);
            setBadge(false);
        }
    }

    function stopListening() {
        if (typeof unsubscribe === "function") unsubscribe();
        unsubscribe = null;
        legacyChecked = false;
    }

    // ---------------------------------------------------------------- drawer
    function openDrawer() {
        const root = byId("cocheras-independencia-widget");
        const drawer = byId("cocheras-drawer");
        const overlay = byId("cocheras-overlay");
        const tabBtn = byId("cocheras-tab-btn");
        if (root) root.classList.add("is-open");
        if (drawer) drawer.hidden = false;
        if (overlay) overlay.hidden = false;
        if (tabBtn) tabBtn.setAttribute("aria-expanded", "true");
        renderAll();
    }

    function closeDrawer() {
        const root = byId("cocheras-independencia-widget");
        const drawer = byId("cocheras-drawer");
        const overlay = byId("cocheras-overlay");
        const tabBtn = byId("cocheras-tab-btn");
        if (root) root.classList.remove("is-open");
        if (drawer) drawer.hidden = true;
        if (overlay) overlay.hidden = true;
        if (tabBtn) tabBtn.setAttribute("aria-expanded", "false");
    }

    function toggleDrawer() {
        const drawer = byId("cocheras-drawer");
        if (drawer && !drawer.hidden) closeDrawer();
        else openDrawer();
    }

    function setupWidget() {
        const tabBtn = byId("cocheras-tab-btn");
        const closeBtn = byId("cocheras-close-btn");
        const overlay = byId("cocheras-overlay");
        if (tabBtn) tabBtn.addEventListener("click", toggleDrawer);
        if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
        if (overlay) overlay.addEventListener("click", closeDrawer);
        if (doc) {
            doc.addEventListener("keydown", (e) => {
                if (e.key === "Escape") {
                    const drawer = byId("cocheras-drawer");
                    if (drawer && !drawer.hidden) closeDrawer();
                }
            });
        }
        loadCache();
        renderAll();
    }

    return {
        saveCochera,
        clearCochera,
        saveAllCocheras,
        openDrawer,
        closeDrawer,
        toggleDrawer,
        renderGrid,
        renderAll,
        startListening,
        stopListening,
        setupWidget,
        getData: () => data
    };
}
