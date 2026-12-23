// ============================================================================
// iPPA - Novedades de recepción, Lámina de Alertas y Sistema de Logs (Firebase v10)
// Colecciones Firestore: "novedades", "novedades_logs" + auditoría en "admin_logs"
// ============================================================================

import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";
import {
    getFirestore, doc, getDoc, collection, addDoc, updateDoc, deleteDoc,
    onSnapshot, query, orderBy, limit, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

// Misma configuración que auth.js (misma sesión de usuario)
const firebaseConfig = {
    apiKey: "AIzaSyBmJWE8ZDALpSjJPM1IhNaTC40a4qW6x2I",
    authDomain: "hostippa.firebaseapp.com",
    projectId: "hostippa",
    storageBucket: "hostippa.firebasestorage.app",
    messagingSenderId: "366412782241",
    appId: "1:366412782241:web:e92d7e622e66afd384eee0"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const USER_EMAIL_DOMAIN = "@ippa.local";
const COLLECTION = "novedades";
const LOGS_COLLECTION = "novedades_logs";
const ADMIN_LOGS_COLLECTION = "admin_logs";

// Recepcionistas y administradores habilitados para escribir (username en minúsculas -> nombre visible)
const RECEPCIONISTAS = {
    edy: "Edy",
    nahuel: "Nahuel",
    sebas: "Sebas",
    emma: "Emma",
    admin: "Admin",
    "zacarias.nahu": "Admin"
};

// Las 7 propiedades (id usado en Firestore, nombre visible, color)
const PROPIEDADES = [
    { id: "milenia",       nombre: "Milenia",       color: "#60a5fa" },
    { id: "mileniaVidt",   nombre: "Milenia Vidt",  color: "#a78bfa" },
    { id: "filiberto",     nombre: "Filiberto",     color: "#f472b6" },
    { id: "baires",        nombre: "Baires",        color: "#34d399" },
    { id: "independencia", nombre: "Independencia", color: "#fbbf24" },
    { id: "hache",         nombre: "Hache Palermo", color: "#fb923c" },
    { id: "aldeaAndina",   nombre: "Aldea Andina",  color: "#22d3ee" }
];
const PROP_BY_ID = Object.fromEntries(PROPIEDADES.map(p => [p.id, p]));

const PRIO_LABELS = {
    urgente: "Urgente / Fuera de servicio",
    aviso: "Aviso importante",
    info: "Informativa"
};

const LS_LAST_PROPS = "ippa_novedades_last_props";
const LS_LOGS_CACHE = "ippa_novedades_logs_cache_v1";
const ALERT_FALLBACK_PREFIX = "__ALERTA__:";

// ---------------------------------------------------------------------------
// Estado
// ---------------------------------------------------------------------------
let currentUser = null;
let currentUsername = "";
let currentUserRole = "host";
let author = null;          // nombre visible si está habilitado para escribir, si no null
let canWrite = false;
let items = [];             // todos los documentos de "novedades" (novedades, rvas y alertas)
let unsubscribe = null;
let unsubscribeNvLogs = null;
let unsubscribeAdminNvLogs = null;
let firstSnapshot = true;
const knownIds = new Set();

let composerType = "novedad";
let selectedProps = new Set();
let filterProps = new Set();
let searchTerm = "";

// Estado de Alertas (Lámina estilo subte)
let alertPrio = "urgente";
let alertProps = new Set(PROPIEDADES.map(p => p.id));
let lastSubwaySignature = null;

// Estado de Logs de Novedades
let remoteNvLogs = [];
let remoteAdminNvLogs = [];
let localCachedLogs = [];
let logFilter = "all";
let logSearchTerm = "";

try {
    localCachedLogs = JSON.parse(localStorage.getItem(LS_LOGS_CACHE) || "[]");
    if (!Array.isArray(localCachedLogs)) localCachedLogs = [];
} catch (e) {
    localCachedLogs = [];
}

const $ = (id) => document.getElementById("nv-" + id);

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------
function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function normalize(str) {
    return String(str ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function todayISO() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function formatFecha(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || "";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
}

function tsToDate(ts) {
    if (!ts) return new Date();
    if (typeof ts.toDate === "function") return ts.toDate();
    return new Date(ts);
}

function timeAgo(date) {
    const diff = Math.max(0, Date.now() - date.getTime());
    const min = Math.floor(diff / 60000);
    if (min < 1) return "recién";
    if (min < 60) return `hace ${min} min`;
    const h = Math.floor(min / 60);
    if (h < 24) return `hace ${h} h`;
    const d = Math.floor(h / 24);
    if (d < 30) return `hace ${d} d`;
    return date.toLocaleDateString("es-AR");
}

function formatDateTimeFull(val) {
    if (!val) return "Reciente";
    const d = typeof val?.toDate === "function" ? val.toDate() : new Date(val);
    if (isNaN(d.getTime())) return String(val);
    return d.toLocaleString("es-AR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}

function getUsernameFromEmail(email) {
    if (!email) return "";
    let base = email.endsWith(USER_EMAIL_DOMAIN) ? email.replace(USER_EMAIL_DOMAIN, "") : email.split("@")[0];
    return base.replace(/_\d+$/, "").toLowerCase();
}

function formatPropsNames(propIds) {
    if (!Array.isArray(propIds) || !propIds.length) return "Sin propiedad";
    if (propIds.length === PROPIEDADES.length) return "Todas las propiedades";
    return propIds.map(id => PROP_BY_ID[id]?.nombre || id).join(", ");
}

function isAlertItem(item) {
    if (!item) return false;
    return item.tipo === "alerta" || String(item.reserva || "").startsWith(ALERT_FALLBACK_PREFIX);
}

function getAlertPrio(item) {
    if (item && item.prioridad && PRIO_LABELS[item.prioridad]) return item.prioridad;
    const r = String(item?.reserva || "");
    if (r.startsWith(ALERT_FALLBACK_PREFIX)) {
        const p = r.slice(ALERT_FALLBACK_PREFIX.length);
        if (PRIO_LABELS[p]) return p;
    }
    return "urgente";
}

function snippet(text, max = 140) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    return clean.length > max ? clean.slice(0, max - 1) + "…" : clean;
}

let toastTimer = null;
function toast(msg, kind = "ok") {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.className = `toast show ${kind}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = "toast"; }, 2600);
}

// ---------------------------------------------------------------------------
// Sistema de Logs y Auditoría de Novedades
// ---------------------------------------------------------------------------
async function recordNovedadesLog({ accion, entidad, entidadId = "", detalle, propiedades = [] }) {
    const nowIso = new Date().toISOString();
    const actorName = author || currentUsername || "Usuario";
    const safeAccion = String(accion || "Acción en Novedades").slice(0, 120);
    const safeDetalle = String(detalle || "-").slice(0, 1000);
    const safeEntidad = ["novedad", "rva", "alerta"].includes(entidad) ? entidad : "novedad";
    const safeProps = Array.isArray(propiedades)
        ? propiedades.filter(id => Boolean(PROP_BY_ID[id])).slice(0, 7)
        : [];

    // 1. Guardar inmediatamente en caché local para feedback instantáneo
    const localEntry = {
        id: "local_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        autor: actorName,
        username: currentUsername || actorName.toLowerCase(),
        accion: safeAccion,
        entidad: safeEntidad,
        entidadId: String(entidadId || "").slice(0, 128),
        detalle: safeDetalle,
        propiedades: safeProps,
        timestamp: nowIso
    };
    localCachedLogs.unshift(localEntry);
    localCachedLogs = localCachedLogs.slice(0, 150);
    try {
        localStorage.setItem(LS_LOGS_CACHE, JSON.stringify(localCachedLogs));
    } catch (e) {}
    renderLogsModal();

    // 2. Registrar en el sistema global de auditoría (admin_logs)
    const adminActionLabel = `Novedades · ${safeAccion}`.slice(0, 200);
    try {
        if (window.authSystem && typeof window.authSystem.logAdminActivity === "function") {
            await window.authSystem.logAdminActivity(adminActionLabel, safeDetalle);
        } else if (currentUser) {
            await addDoc(collection(db, ADMIN_LOGS_COLLECTION), {
                username: String(currentUsername || actorName).slice(0, 100),
                displayName: String(actorName).slice(0, 100),
                action: adminActionLabel,
                details: safeDetalle,
                timestamp: nowIso,
                createdAt: serverTimestamp()
            });
        }
    } catch (err) {
        console.warn("Aviso al registrar en admin_logs:", err);
    }

    // 3. Registrar en colección dedicada novedades_logs (visible para todo el equipo en Novedades)
    if (currentUser && canWrite && author) {
        try {
            await addDoc(collection(db, LOGS_COLLECTION), {
                autor: author,
                autorUid: currentUser.uid,
                username: String(currentUsername || author.toLowerCase()).slice(0, 100),
                accion: safeAccion,
                entidad: safeEntidad,
                entidadId: String(entidadId || "").slice(0, 128),
                detalle: safeDetalle,
                propiedades: safeProps,
                timestamp: nowIso,
                createdAt: serverTimestamp()
            });
        } catch (err) {
            // Si las reglas de novedades_logs aún no se publicaron en Firebase Console, admin_logs + caché local siguen operando sin interrumpir
            console.warn("Aviso al registrar en novedades_logs:", err);
        }
    }
}

function subscribeLogs() {
    if (unsubscribeNvLogs) { unsubscribeNvLogs(); unsubscribeNvLogs = null; }
    if (unsubscribeAdminNvLogs) { unsubscribeAdminNvLogs(); unsubscribeAdminNvLogs = null; }

    // Escuchar novedades_logs (accesible para todos los usuarios activos con las reglas nuevas)
    try {
        const q = query(collection(db, LOGS_COLLECTION), orderBy("createdAt", "desc"), limit(200));
        unsubscribeNvLogs = onSnapshot(q, (snap) => {
            remoteNvLogs = snap.docs.map(d => {
                const data = d.data();
                return {
                    id: "nvlog_" + d.id,
                    autor: data.autor || data.username || "—",
                    username: data.username || "",
                    accion: data.accion || "Acción",
                    entidad: data.entidad || inferEntity(data.accion, data.detalle),
                    detalle: data.detalle || "",
                    timestamp: data.timestamp || (data.createdAt ? tsToDate(data.createdAt).toISOString() : "")
                };
            });
            renderLogsModal();
        }, () => {
            // Silencioso si novedades_logs aún no está publicado en reglas remotas
        });
    } catch (e) {}

    // Si es administrador, escuchar también admin_logs filtrado a Novedades para respaldo histórico completo
    if (currentUserRole === "admin") {
        try {
            const qa = query(collection(db, ADMIN_LOGS_COLLECTION), orderBy("createdAt", "desc"), limit(200));
            unsubscribeAdminNvLogs = onSnapshot(qa, (snap) => {
                remoteAdminNvLogs = [];
                snap.forEach(d => {
                    const data = d.data();
                    const act = String(data.action || "");
                    if (!act.toLowerCase().includes("novedad") && !act.toLowerCase().includes("alerta") && !act.toLowerCase().includes("rva")) return;
                    const cleanAccion = act.replace(/^Novedades\s*·\s*/i, "");
                    remoteAdminNvLogs.push({
                        id: "admlog_" + d.id,
                        autor: data.displayName || data.username || "—",
                        username: data.username || "",
                        accion: cleanAccion,
                        entidad: inferEntity(cleanAccion, data.details),
                        detalle: data.details || "",
                        timestamp: data.timestamp || (data.createdAt ? tsToDate(data.createdAt).toISOString() : "")
                    });
                });
                renderLogsModal();
            }, () => {});
        } catch (e) {}
    }
}

function inferEntity(accion, detalle) {
    const s = `${accion || ""} ${detalle || ""}`.toLowerCase();
    if (s.includes("alerta") || s.includes("lámina")) return "alerta";
    if (s.includes("rva")) return "rva";
    return "novedad";
}

function getMergedLogs() {
    const map = new Map();
    const makeKey = (entry) => {
        const sec = (entry.timestamp || "").slice(0, 16); // minuto exacto
        return `${normalize(entry.autor)}|${normalize(entry.accion)}|${normalize(entry.detalle).slice(0, 80)}|${sec}`;
    };

    // Prioridad: 1) novedades_logs en tiempo real, 2) admin_logs, 3) caché local, 4) reconstrucción de ítems existentes
    [...remoteNvLogs, ...remoteAdminNvLogs, ...localCachedLogs].forEach(entry => {
        const k = makeKey(entry);
        if (!map.has(k)) map.set(k, entry);
    });

    // Si hay documentos previos a la activación de logs que no tienen entrada aún, reconstruir su creación/finalización
    items.forEach(item => {
        const ent = isAlertItem(item) ? "alerta" : (item.tipo === "rva" ? "rva" : "novedad");
        const propsTxt = formatPropsNames(item.propiedades);
        const createdIso = item.createdAt ? tsToDate(item.createdAt).toISOString() : "";
        if (createdIso) {
            const createAction = ent === "alerta" ? "Crear Alerta" : (ent === "rva" ? "Crear RVA" : "Crear Novedad");
            const createDetail = `[${propsTxt}] ${item.apto ? `(Apto/Sector: ${item.apto}) ` : ""}"${snippet(item.texto, 160)}"`;
            const syntheticCreate = {
                id: "syn_c_" + item.id,
                autor: item.autor || "—",
                username: normalize(item.autor || ""),
                accion: createAction,
                entidad: ent,
                detalle: createDetail,
                timestamp: createdIso
            };
            const kc = makeKey(syntheticCreate);
            // Evitar duplicar si ya existe un log real del mismo minuto y autor para la misma entidad
            const alreadyLogged = Array.from(map.values()).some(x =>
                normalize(x.autor) === normalize(syntheticCreate.autor) &&
                x.entidad === ent &&
                x.accion.toLowerCase().includes("crear") &&
                Math.abs(new Date(x.timestamp).getTime() - new Date(createdIso).getTime()) < 90000 &&
                normalize(x.detalle).includes(normalize(snippet(item.texto, 35)))
            );
            if (!alreadyLogged && !map.has(kc)) map.set(kc, syntheticCreate);
        }

        if (item.finalizado && item.finalizadoAt) {
            const finIso = tsToDate(item.finalizadoAt).toISOString();
            const finAction = ent === "alerta" ? "Resolver Alerta" : (ent === "rva" ? "Finalizar RVA" : "Finalizar Novedad");
            const finDetail = `[${propsTxt}] "${snippet(item.texto, 160)}"`;
            const syntheticFin = {
                id: "syn_f_" + item.id,
                autor: item.finalizadoPor || item.autor || "—",
                username: normalize(item.finalizadoPor || ""),
                accion: finAction,
                entidad: ent,
                detalle: finDetail,
                timestamp: finIso
            };
            const alreadyFin = Array.from(map.values()).some(x =>
                normalize(x.autor) === normalize(syntheticFin.autor) &&
                x.entidad === ent &&
                (x.accion.toLowerCase().includes("finaliz") || x.accion.toLowerCase().includes("resolv")) &&
                Math.abs(new Date(x.timestamp).getTime() - new Date(finIso).getTime()) < 90000 &&
                normalize(x.detalle).includes(normalize(snippet(item.texto, 35)))
            );
            const kf = makeKey(syntheticFin);
            if (!alreadyFin && !map.has(kf)) map.set(kf, syntheticFin);
        }
    });

    return Array.from(map.values()).sort((a, b) => (b.timestamp || "").localeCompare(a.timestamp || ""));
}

function renderLogsModal() {
    const all = getMergedLogs();
    const countEl = $("logs-count");
    if (countEl) {
        countEl.textContent = all.length;
        countEl.style.display = all.length ? "" : "none";
    }

    const tbody = $("logs-tbody");
    if (!tbody) return;

    const term = normalize(logSearchTerm).trim();
    const filtered = all.filter(entry => {
        const actLow = normalize(entry.accion);
        if (logFilter === "alerta" && entry.entidad !== "alerta") return false;
        if (logFilter === "novedad" && entry.entidad !== "novedad") return false;
        if (logFilter === "rva" && entry.entidad !== "rva") return false;
        if (logFilter === "delete" && !actLow.includes("eliminar")) return false;

        if (!term) return true;
        const hay = normalize(`${entry.autor} ${entry.accion} ${entry.detalle} ${formatDateTimeFull(entry.timestamp)}`);
        return term.split(/\s+/).every(w => hay.includes(w));
    });

    if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="4" class="nv-logs-empty">No hay registros que coincidan con el filtro seleccionado.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered.map(entry => {
        const actLow = normalize(entry.accion);
        let badgeCls = "lb-nov";
        if (actLow.includes("eliminar")) badgeCls = "lb-del";
        else if (entry.entidad === "alerta") badgeCls = "lb-alert";
        else if (actLow.includes("finaliz") || actLow.includes("resolv")) badgeCls = "lb-done";
        else if (entry.entidad === "rva") badgeCls = "lb-rva";

        const authorClass = "author-" + normalize(entry.autor || "x");
        const initial = (entry.autor || "?").charAt(0).toUpperCase();

        return `
            <tr>
                <td class="nv-log-time">${esc(formatDateTimeFull(entry.timestamp))}</td>
                <td>
                    <span class="author ${authorClass}">
                        <span class="avatar sm">${esc(initial)}</span>
                        ${esc(entry.autor || "—")}
                    </span>
                </td>
                <td><span class="nv-log-badge ${badgeCls}">${esc(entry.accion)}</span></td>
                <td>${esc(entry.detalle || "-")}</td>
            </tr>
        `;
    }).join("");
}

// ---------------------------------------------------------------------------
// Mostrar / ocultar la sección dentro de la web principal
// ---------------------------------------------------------------------------
function showNovedades() {
    const view = document.getElementById("novedades-view");
    const main = document.querySelector(".main-content");
    if (!view || !main) return;
    const empty = document.getElementById("empty-state");
    const content = document.getElementById("content");
    if (empty) empty.classList.add("hidden");
    if (content) content.classList.add("hidden");
    view.classList.remove("hidden");
    main.classList.add("nv-active");
    document.body.classList.add("nv-open");
    document.querySelectorAll(".novedades-sidebar-btn").forEach(b => b.classList.add("active"));
    main.scrollTop = 0;
    if (typeof window.closeSidebarOnMobile === "function") window.closeSidebarOnMobile();
    lastSubwaySignature = null;
    render();
    setTimeout(() => { const t = $("f-texto"); if (t && canWrite) t.focus({ preventScroll: true }); }, 50);
}

function hideNovedades() {
    const view = document.getElementById("novedades-view");
    const main = document.querySelector(".main-content");
    if (!view || view.classList.contains("hidden")) return;
    closeAlertModal();
    closeLogsModal();
    view.classList.add("hidden");
    if (main) main.classList.remove("nv-active");
    document.body.classList.remove("nv-open");
    document.querySelectorAll(".novedades-sidebar-btn").forEach(b => b.classList.remove("active"));
    const content = document.getElementById("content");
    const empty = document.getElementById("empty-state");
    if (content && content.classList.contains("hidden") && empty) empty.classList.remove("hidden");
}

window.showNovedades = showNovedades;
window.hideNovedades = hideNovedades;

// Cuando la web principal muestra una propiedad / resultados, se oculta Novedades
document.addEventListener("DOMContentLoaded", () => {
    const content = document.getElementById("content");
    if (content) {
        new MutationObserver(() => {
            if (!content.classList.contains("hidden")) hideNovedades();
        }).observe(content, { attributes: true, attributeFilter: ["class"] });
    }
});

// ---------------------------------------------------------------------------
// Control de acceso (la web principal ya exige iniciar sesión)
// ---------------------------------------------------------------------------
onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    if (unsubscribe) { unsubscribe(); unsubscribe = null; }
    if (unsubscribeNvLogs) { unsubscribeNvLogs(); unsubscribeNvLogs = null; }
    if (unsubscribeAdminNvLogs) { unsubscribeAdminNvLogs(); unsubscribeAdminNvLogs = null; }
    items = [];
    remoteNvLogs = [];
    remoteAdminNvLogs = [];
    canWrite = false;
    author = null;
    currentUsername = "";
    currentUserRole = "host";
    lastSubwaySignature = null;

    if (!user) {
        hideNovedades();
        render();
        return;
    }

    let profile = null;
    try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) profile = snap.data();
    } catch (err) {
        console.warn("No se pudo leer el perfil:", err);
    }

    const username = ((profile && profile.username) || getUsernameFromEmail(user.email)).toLowerCase();
    const status = profile ? profile.status : null;
    if (status && status !== "active") return;

    currentUsername = username;
    currentUserRole = (profile && profile.role) || "host";
    author = RECEPCIONISTAS[username] || null;
    canWrite = Boolean(author);
    setupView();
});

let viewReady = false;
function setupView() {
    const composer = $("composer");
    const writingAs = $("writing-as");
    const banner = $("readonly");
    const crearAlertaBtn = $("btn-crear-alerta");
    const alertForm = $("alert-form");
    const alertReadonlyNote = $("alert-readonly-note");

    if (canWrite) {
        composer.style.display = "";
        banner.style.display = "none";
        writingAs.innerHTML = `Escribiendo como <strong>${esc(author)}</strong>`;
        if (crearAlertaBtn) crearAlertaBtn.classList.remove("is-readonly");
        if (alertForm) alertForm.style.display = "";
        if (alertReadonlyNote) alertReadonlyNote.style.display = "none";
    } else {
        composer.style.display = "none";
        writingAs.textContent = "";
        banner.style.display = "";
        banner.textContent = "Modo lectura: solo Edy, Nahuel, Sebas y Emma pueden crear y finalizar novedades o alertas.";
        if (crearAlertaBtn) crearAlertaBtn.classList.add("is-readonly");
        if (alertForm) alertForm.style.display = "none";
        if (alertReadonlyNote) alertReadonlyNote.style.display = "";
    }

    $("f-fecha").value = todayISO();
    if (!viewReady) {
        viewReady = true;
        renderPropChips();
        renderFilterChips();
        renderAlertPropChips();
    }
    subscribe();
    subscribeLogs();
}

function subscribe() {
    firstSnapshot = true;
    knownIds.clear();
    const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
    unsubscribe = onSnapshot(q, (snap) => {
        items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        render();
        renderLogsModal();
        firstSnapshot = false;
    }, (err) => {
        console.error("Error escuchando novedades:", err);
        const denied = err && err.code === "permission-denied";
        toast(denied ? "Sin permiso en Firestore: faltan publicar las reglas nuevas." : "No se pudieron cargar las novedades.", "err");
    });
}

// ---------------------------------------------------------------------------
// Chips de propiedades (compositor, filtros y modal de alertas)
// ---------------------------------------------------------------------------
function chipHTML(p, active) {
    return `<button type="button" class="chip${active ? " active" : ""}" data-prop="${p.id}" style="--chip:${p.color}">
        <span class="chip-dot"></span>${esc(p.nombre)}</button>`;
}

function renderPropChips() {
    try {
        const saved = JSON.parse(localStorage.getItem(LS_LAST_PROPS) || "[]");
        saved.forEach(id => { if (PROP_BY_ID[id]) selectedProps.add(id); });
    } catch (e) {}
    const box = $("prop-chips");
    const paint = () => { box.innerHTML = PROPIEDADES.map(p => chipHTML(p, selectedProps.has(p.id))).join(""); };
    paint();
    box.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        const id = btn.dataset.prop;
        selectedProps.has(id) ? selectedProps.delete(id) : selectedProps.add(id);
        btn.classList.toggle("active");
        $("composer-error").textContent = "";
    });
}

function renderFilterChips() {
    const box = $("filter-chips");
    box.innerHTML = PROPIEDADES.map(p => chipHTML(p, false)).join("");
    box.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        const id = btn.dataset.prop;
        filterProps.has(id) ? filterProps.delete(id) : filterProps.add(id);
        btn.classList.toggle("active");
        updateClearBtn();
        render();
    });
    $("clear-filters").addEventListener("click", () => {
        filterProps.clear();
        searchTerm = "";
        $("search-input").value = "";
        box.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
        updateClearBtn();
        render();
    });
}

function renderAlertPropChips() {
    const box = $("alert-prop-chips");
    const toggleAllBtn = $("alert-all-props");
    if (!box) return;

    const syncUI = () => {
        box.innerHTML = PROPIEDADES.map(p => chipHTML(p, alertProps.has(p.id))).join("");
        if (toggleAllBtn) {
            toggleAllBtn.textContent = alertProps.size === PROPIEDADES.length ? "Deseleccionar todas" : "Seleccionar todas";
        }
    };
    syncUI();

    box.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        const id = btn.dataset.prop;
        alertProps.has(id) ? alertProps.delete(id) : alertProps.add(id);
        $("alert-error").textContent = "";
        syncUI();
    });

    if (toggleAllBtn) {
        toggleAllBtn.addEventListener("click", () => {
            if (alertProps.size === PROPIEDADES.length) {
                alertProps.clear();
            } else {
                PROPIEDADES.forEach(p => alertProps.add(p.id));
            }
            $("alert-error").textContent = "";
            syncUI();
        });
    }
}

function updateClearBtn() {
    $("clear-filters").style.display = (filterProps.size || searchTerm) ? "inline" : "none";
}

// ---------------------------------------------------------------------------
// Compositor de Novedades y RVAs
// ---------------------------------------------------------------------------
function setType(type) {
    composerType = type;
    document.querySelectorAll(".type-btn").forEach(b => b.classList.toggle("active", b.dataset.type === type));
    $("field-monto").style.display = type === "rva" ? "" : "none";
    $("composer").classList.toggle("is-rva", type === "rva");
    $("composer").classList.toggle("is-pedido", type === "pedido");
}

function showColumn(col) {
    document.querySelectorAll(".col-tab").forEach(t => t.classList.toggle("active", t.dataset.col === col));
    document.querySelectorAll(".column").forEach(c => c.classList.toggle("active", c.dataset.col === col));
}

let saving = false;
async function saveNovedad() {
    if (!canWrite || saving) return;
    const errEl = $("composer-error");
    errEl.textContent = "";

    const texto = $("f-texto").value.trim();
    const fecha = $("f-fecha").value || todayISO();
    const apto = $("f-apto").value.trim();
    const reserva = $("f-reserva").value.trim();
    const monto = composerType === "rva" ? $("f-monto").value.trim() : "";
    const propiedades = PROPIEDADES.map(p => p.id).filter(id => selectedProps.has(id));

    if (!propiedades.length) { errEl.textContent = "Elegí al menos una propiedad."; return; }
    if (!texto) { errEl.textContent = "Escribí el detalle de la novedad."; $("f-texto").focus(); return; }

    saving = true;
    $("btn-save").disabled = true;
    try {
        const docRef = await addDoc(collection(db, COLLECTION), {
            tipo: composerType,
            finalizado: false,
            propiedades,
            apto,
            reserva,
            fecha,
            texto,
            monto,
            autor: author,
            autorUid: currentUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            finalizadoPor: "",
            finalizadoAt: null
        });

        const metaParts = [];
        if (apto) metaParts.push(`Apto: ${apto}`);
        if (reserva) metaParts.push(`Rva: ${reserva}`);
        if (composerType === "rva" && monto) metaParts.push(`Monto: $${monto}`);
        const metaStr = metaParts.length ? ` (${metaParts.join(" · ")})` : "";

        const logAccion = composerType === "rva" ? "Crear RVA" : (composerType === "pedido" ? "Crear Pedido" : "Crear Novedad");
        const logEntidad = composerType === "rva" ? "rva" : (composerType === "pedido" ? "pedido" : "novedad");

        recordNovedadesLog({
            accion: logAccion,
            entidad: logEntidad,
            entidadId: docRef.id,
            propiedades,
            detalle: `[${formatPropsNames(propiedades)}]${metaStr} "${snippet(texto, 220)}"`
        });

        try { localStorage.setItem(LS_LAST_PROPS, JSON.stringify(propiedades)); } catch (e) {}
        $("f-texto").value = "";
        $("f-apto").value = "";
        $("f-reserva").value = "";
        $("f-monto").value = "";
        $("f-fecha").value = todayISO();
        $("f-texto").focus();
        toast(composerType === "rva" ? "RVA agregada ✓" : (composerType === "pedido" ? "Pedido agregado ✓" : "Novedad agregada ✓"));
        if (window.matchMedia("(max-width: 900px)").matches) showColumn(composerType === "rva" ? "rva" : "novedades");
    } catch (err) {
        console.error(err);
        errEl.textContent = err.code === "permission-denied"
            ? "Sin permiso: hay que publicar las reglas de Firestore nuevas."
            : "No se pudo guardar. Probá de nuevo.";
    } finally {
        saving = false;
        $("btn-save").disabled = false;
    }
}

// ---------------------------------------------------------------------------
// Alertas Importantes (Lámina estilo subte + Modal Crear Alerta)
// ---------------------------------------------------------------------------
function openAlertModal(focusInput = false) {
    const modal = $("alert-modal");
    if (!modal) return;
    $("alert-error").textContent = "";
    modal.hidden = false;
    if (focusInput && canWrite) {
        setTimeout(() => { $("alert-texto")?.focus(); }, 40);
    } else if (focusInput && !canWrite) {
        toast("Modo lectura: solo Edy, Nahuel, Sebas y Emma pueden crear alertas.", "err");
    }
}

function closeAlertModal() {
    const modal = $("alert-modal");
    if (modal) modal.hidden = true;
}

function openLogsModal() {
    const modal = $("logs-modal");
    if (!modal) return;
    renderLogsModal();
    modal.hidden = false;
}

function closeLogsModal() {
    const modal = $("logs-modal");
    if (modal) modal.hidden = true;
}

let savingAlert = false;
async function saveAlerta() {
    if (!canWrite) {
        toast("Modo lectura: no tenés permisos para publicar alertas.", "err");
        return;
    }
    if (savingAlert) return;

    const errEl = $("alert-error");
    errEl.textContent = "";

    const texto = $("alert-texto").value.trim();
    const sector = $("alert-sector").value.trim();
    const propiedades = PROPIEDADES.map(p => p.id).filter(id => alertProps.has(id));

    if (!propiedades.length) {
        errEl.textContent = "Seleccioná al menos una propiedad afectada (o todas).";
        return;
    }
    if (!texto) {
        errEl.textContent = "Escribí el mensaje de la alerta que pasará por la lámina.";
        $("alert-texto").focus();
        return;
    }

    savingAlert = true;
    $("btn-save-alerta").disabled = true;

    const baseDoc = {
        finalizado: false,
        propiedades,
        apto: sector,
        fecha: todayISO(),
        texto,
        monto: "",
        autor: author,
        autorUid: currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        finalizadoPor: "",
        finalizadoAt: null
    };

    try {
        let docRef;
        try {
            docRef = await addDoc(collection(db, COLLECTION), {
                ...baseDoc,
                tipo: "alerta",
                prioridad: alertPrio,
                reserva: ""
            });
        } catch (primaryErr) {
            if (primaryErr && primaryErr.code === "permission-denied") {
                // Compatibilidad inmediata si aún no se pegaron las reglas actualizadas en Firebase Console
                docRef = await addDoc(collection(db, COLLECTION), {
                    ...baseDoc,
                    tipo: "novedad",
                    reserva: `${ALERT_FALLBACK_PREFIX}${alertPrio}`
                });
            } else {
                throw primaryErr;
            }
        }

        const sectorInfo = sector ? ` (${sector})` : "";
        recordNovedadesLog({
            accion: "Crear Alerta",
            entidad: "alerta",
            entidadId: docRef.id,
            propiedades,
            detalle: `[${formatPropsNames(propiedades)}]${sectorInfo} (${PRIO_LABELS[alertPrio] || alertPrio}): "${snippet(texto, 240)}"`
        });

        $("alert-texto").value = "";
        $("alert-sector").value = "";
        toast("Alerta publicada en la lámina ✓");
        closeAlertModal();
    } catch (err) {
        console.error("Error guardando alerta:", err);
        errEl.textContent = err.code === "permission-denied"
            ? "Sin permiso en Firestore: verificá las reglas publicadas."
            : "No se pudo publicar la alerta. Intentá nuevamente.";
    } finally {
        savingAlert = false;
        $("btn-save-alerta").disabled = false;
    }
}

async function toggleAlertaResuelta(id, resolved) {
    if (!canWrite) return;
    const item = items.find(i => i.id === id);
    if (!item) return;

    try {
        await updateDoc(doc(db, COLLECTION, id), {
            finalizado: resolved,
            finalizadoPor: resolved ? author : "",
            finalizadoAt: resolved ? serverTimestamp() : null,
            updatedAt: serverTimestamp()
        });

        const sectorInfo = item.apto ? ` (${item.apto})` : "";
        recordNovedadesLog({
            accion: resolved ? "Resolver Alerta" : "Reactivar Alerta",
            entidad: "alerta",
            entidadId: id,
            propiedades: item.propiedades || [],
            detalle: `${resolved ? "Quitó de la lámina (resuelta)" : "Reactivó en la lámina"} [${formatPropsNames(item.propiedades)}]${sectorInfo}: "${snippet(item.texto, 200)}" (creada por ${item.autor || "—"})`
        });

        toast(resolved ? "Alerta marcada como resuelta ✓" : "Alerta reactivada en la lámina");
    } catch (err) {
        console.error(err);
        toast("No se pudo actualizar la alerta.", "err");
    }
}

async function removeAlerta(id) {
    if (!canWrite) return;
    const item = items.find(i => i.id === id);
    if (!confirm("¿Eliminar esta alerta de forma permanente?")) return;

    try {
        await deleteDoc(doc(db, COLLECTION, id));
        if (item) {
            const sectorInfo = item.apto ? ` (${item.apto})` : "";
            recordNovedadesLog({
                accion: "Eliminar Alerta",
                entidad: "alerta",
                entidadId: id,
                propiedades: item.propiedades || [],
                detalle: `Eliminó alerta [${formatPropsNames(item.propiedades)}]${sectorInfo}: "${snippet(item.texto, 200)}" (creada por ${item.autor || "—"}, estado: ${item.finalizado ? "Resuelta" : "Activa"})`
            });
        }
        toast("Alerta eliminada");
    } catch (err) {
        console.error(err);
        toast("No se pudo eliminar la alerta.", "err");
    }
}

function renderSubwayBanner(activeAlerts, resolvedCount) {
    const banner = $("subway-banner");
    const badgeText = $("subway-badge-text");
    const groupA = $("subway-group-a");
    const groupB = $("subway-group-b");
    const track = $("subway-track");
    const manageLabel = $("subway-manage-label");
    if (!banner || !groupA || !groupB || !track) return;

    if (!activeAlerts.length) {
        banner.className = "subway-lamina is-calm";
        if (badgeText) badgeText.textContent = "OPERATIVO";
        if (manageLabel) manageLabel.textContent = resolvedCount ? `Historial (${resolvedCount})` : "Alertas";

        const calmSig = "CALM_EMPTY";
        if (lastSubwaySignature !== calmSig) {
            lastSubwaySignature = calmSig;
            const msg = `<span class="subway-empty-msg">● SIN NOVEDADES CRÍTICAS EN CIRCULACIÓN — Todos los servicios operando con normalidad · Para avisos importantes (ascensor, pileta, cortes) usá «Crear Alerta»</span>`;
            groupA.innerHTML = `${msg}${msg}`;
            groupB.innerHTML = groupA.innerHTML;
            track.style.setProperty("--subway-duration", "48s");
        }
        return;
    }

    const hasUrgent = activeAlerts.some(a => getAlertPrio(a) === "urgente");
    banner.className = `subway-lamina${hasUrgent ? " has-urgent" : ""}`;
    if (badgeText) {
        badgeText.textContent = activeAlerts.length === 1 ? "ALERTA" : `ALERTAS (${activeAlerts.length})`;
    }
    if (manageLabel) {
        manageLabel.textContent = canWrite ? `Gestionar (${activeAlerts.length})` : `Ver (${activeAlerts.length})`;
    }

    const sig = activeAlerts.map(a => `${a.id}:${getAlertPrio(a)}:${(a.propiedades || []).join(",")}:${a.apto}:${a.texto}:${a.autor}`).join("||");
    if (sig === lastSubwaySignature) return;
    lastSubwaySignature = sig;

    const singlePassHTML = activeAlerts.map(a => {
        const prio = getAlertPrio(a);
        const icon = prio === "urgente" ? "🚨" : (prio === "info" ? "ℹ️" : "⚠️");
        const props = a.propiedades || [];
        const propLabel = props.length === PROPIEDADES.length
            ? "TODAS LAS PROPIEDADES"
            : props.map(id => PROP_BY_ID[id]?.nombre || id).join(" · ");
        const sectorHTML = a.apto ? `<span class="subway-sector">${esc(a.apto)}:</span>` : "";

        return `<span class="subway-item prio-${esc(prio)}">
            <span>${icon}</span>
            <span class="subway-prop-tag">${esc(propLabel)}</span>
            ${sectorHTML}
            <span class="subway-msg">${esc(a.texto)}</span>
            <span class="subway-author">— ${esc(a.autor || "Recepción")}</span>
            <span class="subway-sep">◆</span>
        </span>`;
    }).join("");

    // Repetir el bloque si hay pocas alertas para cubrir pantallas anchas sin saltos
    const repeatCount = activeAlerts.length === 1 ? 3 : (activeAlerts.length === 2 ? 2 : 1);
    const fullGroupHTML = Array(repeatCount).fill(singlePassHTML).join("");
    groupA.innerHTML = fullGroupHTML;
    groupB.innerHTML = fullGroupHTML;

    // Velocidad lenta y constante estilo cartel de subte (~42 px por segundo)
    requestAnimationFrame(() => {
        const width = groupA.scrollWidth || 1200;
        const seconds = Math.max(30, Math.round(width / 42));
        track.style.setProperty("--subway-duration", `${seconds}s`);
    });
}

function renderAlertsModalLists(activeAlerts, resolvedAlerts) {
    const activeCount = $("active-alerts-count");
    const resolvedCount = $("resolved-alerts-count");
    const activeList = $("active-alerts-list");
    const resolvedList = $("resolved-alerts-list");
    const resolvedDetails = $("resolved-alerts-details");
    if (!activeList || !resolvedList) return;

    if (activeCount) activeCount.textContent = activeAlerts.length;
    if (resolvedCount) resolvedCount.textContent = resolvedAlerts.length;
    if (resolvedDetails) resolvedDetails.style.display = resolvedAlerts.length ? "" : "none";

    const rowHTML = (a, isResolved) => {
        const prio = getAlertPrio(a);
        const prioBadge = prio === "urgente" ? "🔴 Urgente" : (prio === "info" ? "🔵 Info" : "🟡 Aviso");
        const tags = (a.propiedades || []).length === PROPIEDADES.length
            ? `<span class="tag" style="--chip:#fbbf24"><span class="chip-dot"></span>Todas las propiedades</span>`
            : (a.propiedades || []).map(id => {
                const p = PROP_BY_ID[id];
                return p ? `<span class="tag" style="--chip:${p.color}"><span class="chip-dot"></span>${esc(p.nombre)}</span>` : "";
            }).join("");
        const sectorTag = a.apto ? `<span class="meta-pill">${esc(a.apto)}</span>` : "";
        const created = tsToDate(a.createdAt);
        const resolvedMeta = isResolved
            ? ` · Resuelta por <strong>${esc(a.finalizadoPor || "—")}</strong>${a.finalizadoAt ? " (" + esc(timeAgo(tsToDate(a.finalizadoAt))) + ")" : ""}`
            : "";

        return `
            <div class="nv-alert-row prio-${esc(prio)}${isResolved ? " is-resolved" : ""}" data-alert-id="${a.id}">
                <div class="nv-alert-row-main">
                    <div class="nv-alert-row-tags">
                        <span class="meta-pill">${prioBadge}</span>
                        ${sectorTag}
                        ${tags}
                    </div>
                    <div class="nv-alert-row-text">${esc(a.texto)}</div>
                    <div class="nv-alert-row-meta">
                        Publicada por <strong>${esc(a.autor || "—")}</strong> · ${esc(formatFecha(a.fecha))} (${esc(timeAgo(created))})${resolvedMeta}
                    </div>
                </div>
                ${canWrite ? `
                <div class="nv-alert-row-actions">
                    ${isResolved
                        ? `<button type="button" class="nv-mini-btn reopen" data-alert-action="reopen">↺ Reactivar</button>`
                        : `<button type="button" class="nv-mini-btn resolve" data-alert-action="resolve">✓ Resolver</button>`
                    }
                    <button type="button" class="nv-mini-btn danger" data-alert-action="delete" title="Eliminar alerta">🗑️</button>
                </div>` : ""}
            </div>
        `;
    };

    activeList.innerHTML = activeAlerts.length
        ? activeAlerts.map(a => rowHTML(a, false)).join("")
        : `<div class="empty" style="padding:18px 10px"><p>No hay alertas activas girando en la lámina.</p></div>`;

    resolvedList.innerHTML = resolvedAlerts.map(a => rowHTML(a, true)).join("");
}

// ---------------------------------------------------------------------------
// Acciones sobre tarjetas de Novedades / RVAs (con registro de Logs)
// ---------------------------------------------------------------------------
async function toggleFinalizado(id, checked, cardEl) {
    if (!canWrite) return;
    const item = items.find(i => i.id === id);
    if (cardEl) cardEl.classList.add("leaving");
    try {
        await updateDoc(doc(db, COLLECTION, id), {
            finalizado: checked,
            finalizadoPor: checked ? author : "",
            finalizadoAt: checked ? serverTimestamp() : null,
            updatedAt: serverTimestamp()
        });

        if (item) {
            const isRva = item.tipo === "rva";
            const metaParts = [];
            if (item.apto) metaParts.push(`Apto: ${item.apto}`);
            if (item.reserva) metaParts.push(`Rva: ${item.reserva}`);
            if (isRva && item.monto) metaParts.push(`Monto: $${item.monto}`);
            const metaStr = metaParts.length ? ` (${metaParts.join(" · ")})` : "";

            recordNovedadesLog({
                accion: checked
                    ? (isRva ? "Finalizar RVA" : "Finalizar Novedad")
                    : (isRva ? "Reabrir RVA" : "Reabrir Novedad"),
                entidad: isRva ? "rva" : "novedad",
                entidadId: id,
                propiedades: item.propiedades || [],
                detalle: `${checked ? "Marcó como finalizada" : "Reabrió"} [${formatPropsNames(item.propiedades)}]${metaStr}: "${snippet(item.texto, 200)}" (creada por ${item.autor || "—"})`
            });
        }

        toast(checked ? "Movida a Finalizado ✓" : "Reabierta");
    } catch (err) {
        console.error(err);
        if (cardEl) cardEl.classList.remove("leaving");
        toast("No se pudo actualizar.", "err");
    }
}

async function removeItem(id) {
    if (!canWrite) return;
    const item = items.find(i => i.id === id);
    if (!confirm("¿Eliminar esta novedad definitivamente?")) return;
    try {
        await deleteDoc(doc(db, COLLECTION, id));
        if (item) {
            const isRva = item.tipo === "rva";
            const metaParts = [];
            if (item.apto) metaParts.push(`Apto: ${item.apto}`);
            if (item.reserva) metaParts.push(`Rva: ${item.reserva}`);
            if (isRva && item.monto) metaParts.push(`Monto: $${item.monto}`);
            const metaStr = metaParts.length ? ` (${metaParts.join(" · ")})` : "";

            recordNovedadesLog({
                accion: isRva ? "Eliminar RVA" : "Eliminar Novedad",
                entidad: isRva ? "rva" : "novedad",
                entidadId: id,
                propiedades: item.propiedades || [],
                detalle: `Eliminó definitivamente [${formatPropsNames(item.propiedades)}]${metaStr}: "${snippet(item.texto, 200)}" (creada por ${item.autor || "—"}, estado: ${item.finalizado ? "Finalizada" : "Pendiente"})`
            });
        }
        toast("Eliminada");
    } catch (err) {
        console.error(err);
        toast("No se pudo eliminar.", "err");
    }
}

// ---------------------------------------------------------------------------
// Render del tablero y lámina
// ---------------------------------------------------------------------------
function matches(item) {
    if (filterProps.size && !(item.propiedades || []).some(p => filterProps.has(p))) return false;
    const term = normalize(searchTerm).trim();
    if (!term) return true;
    const propNames = (item.propiedades || []).map(id => PROP_BY_ID[id]?.nombre || id).join(" ");
    const haystack = normalize([
        item.texto, item.apto, item.reserva, item.autor, item.monto, propNames,
        formatFecha(item.fecha), item.fecha, item.finalizadoPor,
        item.tipo === "rva" ? "rva expedia collect por cobrar" : (item.tipo === "pedido" ? "pedido pedidos" : "novedad")
    ].join(" "));
    return term.split(/\s+/).every(w => haystack.includes(w));
}

function highlight(text) {
    const safe = esc(text).replace(/\n/g, "<br>");
    const term = searchTerm.trim();
    if (!term) return safe;
    const words = term.split(/\s+/).filter(w => w.length > 1).map(w => esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!words.length) return safe;
    return safe.replace(new RegExp(`(${words.join("|")})`, "gi"), "<mark>$1</mark>");
}

function cardHTML(item, isNew) {
    const tags = (item.propiedades || []).map(id => {
        const p = PROP_BY_ID[id];
        return p ? `<span class="tag" style="--chip:${p.color}"><span class="chip-dot"></span>${esc(p.nombre)}</span>` : "";
    }).join("");

    const meta = [];
    if (item.apto) meta.push(`<span class="meta-pill" title="Apartamento"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 21V8l9-5 9 5v13"/><path d="M9 21v-6h6v6"/></svg>Apto ${highlight(item.apto)}</span>`);
    if (item.reserva) meta.push(`<span class="meta-pill" title="Reserva"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/></svg>Rva ${highlight(item.reserva)}</span>`);
    if (item.tipo === "rva" && item.monto) meta.push(`<span class="meta-pill pill-amber" title="Monto">$ ${highlight(item.monto)}</span>`);

    const created = tsToDate(item.createdAt);
    const typeLabel = item.tipo === "rva" ? "RVA" : (item.tipo === "pedido" ? "Pedido" : "Novedad");
    const typeClass = item.tipo === "rva" ? "tb-amber" : (item.tipo === "pedido" ? "tb-purple" : "tb-blue");
    const typeBadge = item.finalizado
        ? `<span class="type-badge ${typeClass}">${typeLabel}</span>` : "";

    const finInfo = item.finalizado
        ? `<div class="fin-info">✓ Finalizado por <strong>${esc(item.finalizadoPor || "—")}</strong>${item.finalizadoAt ? " · " + timeAgo(tsToDate(item.finalizadoAt)) : ""}</div>` : "";

    const authorClass = "author-" + normalize(item.autor || "x");

    return `
    <article class="card${item.finalizado ? " is-done" : ""}${item.tipo === "rva" ? " is-rva" : ""}${item.tipo === "pedido" ? " is-pedido" : ""}${isNew ? " enter" : ""}" data-id="${item.id}">
        <label class="check" title="${item.finalizado ? "Reabrir" : "Marcar como finalizada"}">
            <input type="checkbox" ${item.finalizado ? "checked" : ""} ${canWrite ? "" : "disabled"}>
            <span class="check-box"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></span>
        </label>
        <div class="card-main">
            <div class="card-tags">${tags}${typeBadge}</div>
            <div class="card-text">${highlight(item.texto)}</div>
            ${meta.length ? `<div class="card-meta">${meta.join("")}</div>` : ""}
            ${finInfo}
            <div class="card-foot">
                <span class="author ${authorClass}"><span class="avatar sm">${esc((item.autor || "?").charAt(0))}</span>${highlight(item.autor || "—")}</span>
                <span class="date" title="Cargada ${esc(created.toLocaleString("es-AR"))}">${esc(formatFecha(item.fecha))} · ${esc(timeAgo(created))}</span>
                ${canWrite ? `<button class="icon-btn del" title="Eliminar" type="button"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg></button>` : ""}
            </div>
        </div>
    </article>`;
}

function emptyHTML(text) {
    return `<div class="empty"><div class="empty-icon">✨</div><p>${text}</p></div>`;
}

function paintPedidosGrouped(pedidos, filtering) {
    const el = $("list-pedidos");
    if (!el) return;
    if (!pedidos.length) {
        el.innerHTML = emptyHTML(filtering ? "Nada coincide con tu búsqueda." : "Sin pedidos pendientes.");
        return;
    }

    const groupsHtml = [];
    PROPIEDADES.forEach(prop => {
        if (filterProps.size && !filterProps.has(prop.id)) return;
        const propItems = pedidos.filter(i => (i.propiedades || []).includes(prop.id));
        if (!propItems.length) return;

        const cards = propItems.map(i => cardHTML(i, !firstSnapshot && !knownIds.has(i.id))).join("");
        groupsHtml.push(`
        <div class="pedido-group" data-prop-group="${prop.id}">
            <div class="pedido-group-head">
                <span class="pedido-group-title">
                    <span class="chip-dot" style="background:${prop.color}"></span>
                    ${esc(prop.nombre)}
                    <span class="pedido-group-count">(${propItems.length})</span>
                </span>
                <button type="button" class="pedido-copy-btn" data-copy-prop="${prop.id}" title="Copiar pedidos de ${esc(prop.nombre)} para WhatsApp">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    <span>Copiar</span>
                </button>
            </div>
            ${cards}
        </div>`);
    });

    el.innerHTML = groupsHtml.length
        ? groupsHtml.join("")
        : emptyHTML("Nada coincide con tu búsqueda.");
}

async function copyPedidosByProp(propId, btn) {
    const prop = PROP_BY_ID[propId];
    if (!prop) return;
    const propItems = items.filter(i => !isAlertItem(i) && !i.finalizado && i.tipo === "pedido" && (i.propiedades || []).includes(propId) && matches(i));
    if (!propItems.length) return;

    const lines = propItems.map(i => {
        const meta = [];
        if (i.fecha) meta.push(formatFecha(i.fecha));
        if (i.apto) meta.push(`Apto/Sector: ${i.apto}`);
        if (i.reserva) meta.push(`Rva: ${i.reserva}`);
        const prefix = meta.length ? `[${meta.join(" · ")}] ` : "";
        return `• ${prefix}${i.texto}${i.autor ? ` (${i.autor})` : ""}`;
    });

    const text = `*Pedidos — ${prop.nombre}*\n${lines.join("\n")}`;
    try {
        await navigator.clipboard.writeText(text);
        if (btn) {
            const span = btn.querySelector("span");
            const prev = span ? span.textContent : "";
            btn.classList.add("copied");
            if (span) span.textContent = "Copiado ✓";
            setTimeout(() => {
                btn.classList.remove("copied");
                if (span) span.textContent = prev || "Copiar";
            }, 1800);
        }
        toast(`Pedidos de ${prop.nombre} copiados ✓`);
    } catch (err) {
        console.error(err);
        toast("No se pudo copiar al portapapeles.", "err");
    }
}

function render() {
    const toTime = (x) => tsToDate(x).getTime();

    // Separar alertas (lámina superior) de tarjetas del tablero
    const alertItems = items.filter(isAlertItem);
    const activeAlerts = alertItems.filter(i => !i.finalizado);
    const resolvedAlerts = alertItems.filter(i => i.finalizado)
        .sort((a, b) => toTime(b.finalizadoAt || b.updatedAt) - toTime(a.finalizadoAt || a.updatedAt));

    renderSubwayBanner(activeAlerts, resolvedAlerts.length);
    renderAlertsModalLists(activeAlerts, resolvedAlerts);

    const regularItems = items.filter(i => !isAlertItem(i));
    const visible = regularItems.filter(matches);

    const novedades = visible.filter(i => !i.finalizado && i.tipo !== "rva" && i.tipo !== "pedido");
    const pedidos = visible.filter(i => !i.finalizado && i.tipo === "pedido");
    const rva = visible.filter(i => !i.finalizado && i.tipo === "rva");
    const finalizado = visible.filter(i => i.finalizado)
        .sort((a, b) => toTime(b.finalizadoAt || b.updatedAt) - toTime(a.finalizadoAt || a.updatedAt));

    const filtering = Boolean(filterProps.size || searchTerm.trim());
    const paint = (listId, arr, emptyMsg) => {
        const el = $(listId);
        if (!el) return;
        el.innerHTML = arr.length
            ? arr.map(i => cardHTML(i, !firstSnapshot && !knownIds.has(i.id))).join("")
            : emptyHTML(filtering ? "Nada coincide con tu búsqueda." : emptyMsg);
    };

    paint("list-novedades", novedades, "Sin novedades pendientes. ¡Todo al día!");
    paint("list-finalizado", finalizado, "Acá aparecen las novedades finalizadas.");
    paint("list-rva", rva, "Sin RVAS por cobrar.");
    paintPedidosGrouped(pedidos, filtering);

    items.forEach(i => knownIds.add(i.id));

    const set = (id, n) => { const el = $(id); if (el) el.textContent = n; };
    set("count-novedades", novedades.length); set("tab-count-novedades", novedades.length);
    set("count-pedidos", pedidos.length); set("tab-count-pedidos", pedidos.length);
    set("count-finalizado", finalizado.length); set("tab-count-finalizado", finalizado.length);
    set("count-rva", rva.length); set("tab-count-rva", rva.length);
}

// ---------------------------------------------------------------------------
// Eventos del DOM (Compositor, Tablero, Alertas y Logs)
// ---------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    $("type-toggle").addEventListener("click", (e) => {
        const b = e.target.closest(".type-btn");
        if (b) { setType(b.dataset.type); $("f-texto").focus(); }
    });

    $("btn-save").addEventListener("click", saveNovedad);

    $("f-texto").addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); saveNovedad(); }
    });
    ["f-apto", "f-reserva", "f-monto", "f-fecha"].forEach(id => {
        $(id).addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); saveNovedad(); } });
    });

    $("search-input").addEventListener("input", (e) => {
        searchTerm = e.target.value;
        updateClearBtn();
        render();
    });

    $("col-tabs").addEventListener("click", (e) => {
        const t = e.target.closest(".col-tab");
        if (t) showColumn(t.dataset.col);
    });

    // Tablero: finalizar / eliminar tarjetas
    $("board").addEventListener("change", (e) => {
        const input = e.target.closest(".check input");
        if (!input) return;
        const card = input.closest(".card");
        toggleFinalizado(card.dataset.id, input.checked, card);
    });
    $("board").addEventListener("click", (e) => {
        const copyBtn = e.target.closest("[data-copy-prop]");
        if (copyBtn) {
            copyPedidosByProp(copyBtn.dataset.copyProp, copyBtn);
            return;
        }
        const del = e.target.closest(".del");
        if (del) removeItem(del.closest(".card").dataset.id);
    });

    // Botón abajo a la derecha: Crear Alerta + Lámina superior
    $("btn-crear-alerta")?.addEventListener("click", () => openAlertModal(true));
    $("subway-viewport")?.addEventListener("click", () => openAlertModal(false));
    $("alert-modal-close")?.addEventListener("click", closeAlertModal);
    $("alert-modal")?.addEventListener("click", (e) => {
        if (e.target === $("alert-modal")) closeAlertModal();
    });

    // Selector de prioridad de alerta
    $("alert-prio-group")?.addEventListener("click", (e) => {
        const btn = e.target.closest(".nv-prio-btn");
        if (!btn) return;
        alertPrio = btn.dataset.prio;
        $("alert-prio-group").querySelectorAll(".nv-prio-btn").forEach(b => b.classList.toggle("active", b === btn));
    });

    // Guardar alerta (clic o Enter)
    $("btn-save-alerta")?.addEventListener("click", saveAlerta);
    $("alert-texto")?.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            saveAlerta();
        }
    });

    // Acciones sobre lista de alertas en modal (Resolver / Reactivar / Eliminar)
    $("alert-modal")?.addEventListener("click", (e) => {
        const actionBtn = e.target.closest("[data-alert-action]");
        if (!actionBtn) return;
        const row = actionBtn.closest("[data-alert-row], [data-alert-id]");
        const id = row?.dataset.alertId;
        if (!id) return;
        const act = actionBtn.dataset.alertAction;
        if (act === "resolve") toggleAlertaResuelta(id, true);
        else if (act === "reopen") toggleAlertaResuelta(id, false);
        else if (act === "delete") removeAlerta(id);
    });

    // Modal de Logs de Novedades
    $("btn-logs")?.addEventListener("click", openLogsModal);
    $("logs-modal-close")?.addEventListener("click", closeLogsModal);
    $("logs-modal")?.addEventListener("click", (e) => {
        if (e.target === $("logs-modal")) closeLogsModal();
    });
    $("logs-search")?.addEventListener("input", (e) => {
        logSearchTerm = e.target.value;
        renderLogsModal();
    });
    $("logs-filter-pills")?.addEventListener("click", (e) => {
        const pill = e.target.closest(".nv-log-pill");
        if (!pill) return;
        logFilter = pill.dataset.logfilter || "all";
        $("logs-filter-pills").querySelectorAll(".nv-log-pill").forEach(p => p.classList.toggle("active", p === pill));
        renderLogsModal();
    });

    // Atajos de teclado (/ para buscar, Escape para cerrar modales)
    document.addEventListener("keydown", (e) => {
        if (!document.body.classList.contains("nv-open")) return;
        if (e.key === "Escape") {
            if ($("alert-modal") && !$("alert-modal").hidden) { closeAlertModal(); return; }
            if ($("logs-modal") && !$("logs-modal").hidden) { closeLogsModal(); return; }
        }
        if (e.key === "/" && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) {
            if (($("alert-modal") && !$("alert-modal").hidden) || ($("logs-modal") && !$("logs-modal").hidden)) return;
            e.preventDefault();
            $("search-input").focus();
        }
    });
});

// Refresca "hace X min" cada minuto sin reiniciar la animación de la lámina
setInterval(() => { if (items.length) render(); }, 60000);
