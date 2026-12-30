// Pruebas de comportamiento de cocheras.js: DOM (jsdom) + Firestore emulado + reglas REALES.
import { initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, deleteDoc, collection, onSnapshot, runTransaction } from "firebase/firestore";
import { JSDOM } from "jsdom";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { test, before, after, beforeEach, afterEach } from "node:test";
import { createCocherasSystem } from "../cocheras.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RULES = fs.readFileSync(path.resolve(__dirname, "..", "firestore.rules"), "utf8");

let env;
let clients = [];

before(async () => {
    env = await initializeTestEnvironment({ projectId: "demo-ippa", firestore: { rules: RULES } });
});
after(async () => { await env.cleanup(); });

beforeEach(async () => {
    await env.clearFirestore();
    await env.withSecurityRulesDisabled(async (ctx) => {
        const db = ctx.firestore();
        const mk = (uid, name, role, status) => setDoc(doc(db, `users/${uid}`), {
            uid, email: `${uid.toLowerCase()}@ippa.local`, username: uid.toLowerCase(),
            displayName: name, role, status, createdAt: "2026-01-01T00:00:00.000Z"
        });
        await mk("hostA", "Host A", "host", "active");
        await mk("hostB", "Host B", "host", "active");
        await mk("pend", "Pendiente", "host", "pending");
        await mk("adm", "Admin", "admin", "active");
    });
});

afterEach(() => {
    clients.forEach((c) => c.system.stopListening());
    clients = [];
});

const HTML = `<!doctype html><body>
<div id="cocheras-independencia-widget">
  <div id="cocheras-overlay" hidden></div>
  <button id="cocheras-tab-btn"></button><span id="cocheras-tab-badge"></span>
  <div id="cocheras-drawer" hidden>
    <span id="cocheras-sync-pill"><span id="cocheras-sync-text"></span></span>
    <button id="cocheras-close-btn"></button>
    <div id="cocheras-grid-container"></div>
  </div>
</div>
<div id="cocheras-embedded-grid"></div>
</body>`;

const escapeHtml = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function makeClient(uid, name, opts = {}) {
    const dom = new JSDOM(HTML, { url: "http://localhost/" });
    const logs = [];
    const toasts = [];
    const ctx = env.authenticatedContext(uid, { email: `${uid.toLowerCase()}@ippa.local` });
    const system = createCocherasSystem({
        db: ctx.firestore(),
        firestore: { doc, collection, onSnapshot, runTransaction },
        getActor: () => ({ name, uid }),
        logActivity: async (action, details) => { logs.push({ action, details }); },
        toast: (m) => toasts.push(m),
        escapeHtml,
        readLegacy: opts.readLegacy || null,
        storage: dom.window.localStorage,
        confirmFn: () => true,
        document: dom.window.document
    });
    const client = { dom, doc: dom.window.document, system, logs, toasts, uid };
    clients.push(client);
    return client;
}

async function waitFor(fn, label = "condición", ms = 8000) {
    const start = Date.now();
    for (;;) {
        let v;
        try { v = await fn(); } catch (e) { v = false; }
        if (v) return v;
        if (Date.now() - start > ms) throw new Error(`Timeout esperando: ${label}`);
        await new Promise((r) => setTimeout(r, 25));
    }
}

const input = (c, id, field, prefix = "") => c.doc.getElementById(`${prefix}cochera-${field}-${id}`);
function type(c, id, field, value, prefix = "") {
    const el = input(c, id, field, prefix);
    el.value = value;
    el.dispatchEvent(new c.dom.window.Event("input", { bubbles: true }));
}
const serverDoc = async (id) => {
    let out = null;
    await env.withSecurityRulesDisabled(async (ctx) => {
        const s = await getDoc(doc(ctx.firestore(), "cocheras_independencia", id));
        out = s.exists() ? s.data() : null;
    });
    return out;
};
const serverSet = (id, data) => env.withSecurityRulesDisabled((ctx) => setDoc(doc(ctx.firestore(), "cocheras_independencia", id), data));
const synced = (c) => waitFor(() => c.doc.getElementById("cocheras-sync-text").textContent === "Sincronizado", "badge Sincronizado");
const seed = (id, over = {}) => ({
    id, numero: parseInt(id, 10), vehiculo: "", patente: "", nombreApellido: "", departamento: "", fechaCheckout: "",
    updatedAt: "2026-12-29T10:00:00.000Z", updatedBy: "Seed", updatedByUid: "adm", ...over
});

async function boot(uid, name, opts) {
    const c = makeClient(uid, name, opts);
    c.system.startListening();
    await synced(c);
    return c;
}

test("render inicial: 5 cocheras libres, sin datos inventados, autocomplete desactivado", async () => {
    const c = await boot("hostA", "Host A");
    assert.equal(c.doc.querySelectorAll("#cocheras-grid-container .cochera-card").length, 5);
    assert.equal(c.doc.querySelectorAll("#cocheras-embedded-grid .cochera-card").length, 5);
    assert.equal(c.doc.getElementById("cocheras-tab-badge").textContent, "5 Libres");
    c.doc.querySelectorAll(".cochera-input").forEach((el) => {
        assert.equal(el.getAttribute("autocomplete"), "off");
        assert.equal(el.value, "");
    });
});

test("caché local viejo/stale NO se muestra como verdad: gana el servidor", async () => {
    const c = makeClient("hostA", "Host A");
    c.dom.window.localStorage.setItem("ippa_cocheras_independencia_v3", JSON.stringify({
        "33": { id: "33", numero: 33, vehiculo: "FANTASMA", patente: "OLD111", nombreApellido: "Dato viejo" }
    }));
    c.system.startListening();
    await synced(c);
    assert.equal(input(c, "33", "vehiculo").value, "", "el dato fantasma del caché debe desaparecer");
    assert.equal(await serverDoc("33"), null, "el caché nunca debe subirse al servidor");
});

test("editar + guardar: persiste en Firestore con autor real y registra log con el detalle", async () => {
    const c = await boot("hostA", "Host A");
    type(c, "30", "vehiculo", "Toyota Corolla");
    type(c, "30", "patente", "ab123cd");
    assert.equal(input(c, "30", "patente").value, "AB123CD", "patente en mayúsculas");
    c.doc.querySelector('#cochera-card-30 [data-action="save"]').click();
    await waitFor(async () => (await serverDoc("30")) !== null, "documento 30 creado");
    const s = await serverDoc("30");
    assert.equal(s.vehiculo, "Toyota Corolla");
    assert.equal(s.patente, "AB123CD");
    assert.equal(s.updatedBy, "Host A");
    assert.equal(s.updatedByUid, "hostA");
    assert.equal(s.numero, 30);
    await waitFor(() => c.logs.length === 1, "log");
    assert.equal(c.logs[0].action, "Modificación de cochera");
    assert.match(c.logs[0].details, /Cochera 30/);
    assert.match(c.logs[0].details, /Vehículo: "-" → "Toyota Corolla"/);
    assert.match(c.logs[0].details, /Patente: "-" → "AB123CD"/);
    assert.equal(input(c, "30", "vehiculo").dataset.dirty, "false");
    assert.equal(c.doc.getElementById("cocheras-tab-badge").textContent, "1/5 Ocupadas");
});

test("Enter en un campo guarda la cochera", async () => {
    const c = await boot("hostA", "Host A");
    type(c, "34", "nombre", "Maria Gomez");
    input(c, "34", "nombre").dispatchEvent(new c.dom.window.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await waitFor(async () => (await serverDoc("34"))?.nombreApellido === "Maria Gomez", "guardado con Enter");
});

test("BUG REPORTADO: un cambio remoto NO pisa lo que estoy escribiendo, y mis campos intactos sí se actualizan", async () => {
    await serverSet("30", seed("30", { vehiculo: "Auto original", patente: "AAA111" }));
    const a = await boot("hostA", "Host A");
    const b = await boot("hostB", "Host B");
    await waitFor(() => input(a, "30", "vehiculo").value === "Auto original", "A ve el dato inicial");

    type(a, "30", "vehiculo", "Escribiendo A...");          // A está editando vehículo
    type(b, "30", "patente", "ZZ999ZZ");                    // B cambia la patente y guarda
    await b.system.saveCochera("30");

    await waitFor(() => input(a, "30", "patente").value === "ZZ999ZZ", "A recibe patente de B");
    assert.equal(input(a, "30", "vehiculo").value, "Escribiendo A...", "lo que A tipea no se pisa");

    await a.system.saveCochera("30");
    const s = await serverDoc("30");
    assert.equal(s.vehiculo, "Escribiendo A...");
    assert.equal(s.patente, "ZZ999ZZ", "el cambio de B sobrevive al guardado de A");
    assert.match(a.logs[0].details, /Vehículo/);
    assert.doesNotMatch(a.logs[0].details, /Patente/, "A solo modificó vehículo");
});

test("mismo campo editado por dos usuarios: gana el último en guardar y el log muestra el valor pisado", async () => {
    await serverSet("30", seed("30", { vehiculo: "Original" }));
    const a = await boot("hostA", "Host A");
    const b = await boot("hostB", "Host B");
    await waitFor(() => input(a, "30", "vehiculo").value === "Original", "A inicial");

    type(a, "30", "vehiculo", "De A");
    type(b, "30", "vehiculo", "De B");
    await b.system.saveCochera("30");
    await waitFor(() => a.system.getData()["30"].vehiculo === "De B", "A recibe De B");
    assert.equal(input(a, "30", "vehiculo").value, "De A", "A conserva lo que tipeó");
    await a.system.saveCochera("30");

    assert.equal((await serverDoc("30")).vehiculo, "De A");
    assert.match(a.logs[0].details, /"De B" → "De A"/);
});

test("guardados simultáneos de campos distintos en la misma cochera: no se pierde ninguno (transacción)", async () => {
    await serverSet("35", seed("35"));
    const a = await boot("hostA", "Host A");
    const b = await boot("hostB", "Host B");
    type(a, "35", "vehiculo", "Auto A");
    type(b, "35", "nombre", "Nombre B");
    const [ra, rb] = await Promise.all([a.system.saveCochera("35"), b.system.saveCochera("35")]);
    assert.ok(ra.ok && rb.ok);
    const s = await serverDoc("35");
    assert.equal(s.vehiculo, "Auto A");
    assert.equal(s.nombreApellido, "Nombre B");
});

test("cliente con datos DESACTUALIZADOS no puede pisar cambios ajenos al guardar", async () => {
    await serverSet("30", seed("30", { vehiculo: "V0", patente: "P0", departamento: "1A" }));
    const a = await boot("hostA", "Host A");
    await waitFor(() => input(a, "30", "vehiculo").value === "V0", "A inicial");
    a.system.stopListening();                                // A pierde sincronización
    await serverSet("30", seed("30", { vehiculo: "V0", patente: "P-NUEVA", departamento: "9Z" }));

    type(a, "30", "vehiculo", "V1");
    await a.system.saveCochera("30");
    const s = await serverDoc("30");
    assert.equal(s.vehiculo, "V1");
    assert.equal(s.patente, "P-NUEVA", "no se restauró la patente vieja");
    assert.equal(s.departamento, "9Z", "no se restauró el depto viejo");
});

test("sin cambios / escribir y volver al valor original: no escribe ni registra log", async () => {
    const c = await boot("hostA", "Host A");
    const r1 = await c.system.saveCochera("30");
    assert.deepEqual([r1.ok, r1.changed], [true, false]);
    type(c, "30", "vehiculo", "algo");
    type(c, "30", "vehiculo", "");                           // vuelve a vacío (queda dirty)
    const r2 = await c.system.saveCochera("30");
    assert.deepEqual([r2.ok, r2.changed], [true, false]);
    assert.equal(await serverDoc("30"), null);
    assert.equal(c.logs.length, 0);
    assert.equal(input(c, "30", "vehiculo").dataset.dirty, "false");
});

test("falla de permisos: error visible, nada se guarda 'localmente', el texto queda editable", async () => {
    const c = await boot("pend", "Pendiente");
    type(c, "30", "vehiculo", "No debería guardarse");
    const r = await c.system.saveCochera("30");
    assert.equal(r.ok, false);
    assert.ok(c.toasts.some((m) => /No se pudo guardar la cochera 30/.test(m)), "toast de error");
    assert.equal(input(c, "30", "vehiculo").dataset.dirty, "true", "sigue editable para reintentar");
    assert.equal(input(c, "30", "vehiculo").value, "No debería guardarse");
    assert.equal(await serverDoc("30"), null);
    assert.equal(c.logs.length, 0, "no se loguea un cambio que no ocurrió");
    assert.equal(c.doc.getElementById("cocheras-sync-text").textContent, "Sin conexión");
});

test("liberar cochera: queda vacía en servidor, registra quién y qué había, no toca otras cocheras", async () => {
    await serverSet("33", seed("33", { vehiculo: "VW Bora", patente: "MDT976", nombreApellido: "Stijn", departamento: "5C" }));
    await serverSet("34", seed("34", { vehiculo: "VW Suran", patente: "MDT980" }));
    const c = await boot("hostA", "Host A");
    await waitFor(() => input(c, "33", "vehiculo").value === "VW Bora", "datos cargados");
    const r = await c.system.clearCochera("33");
    assert.ok(r.ok);
    const s33 = await serverDoc("33");
    assert.equal(s33.vehiculo, "");
    assert.equal(s33.nombreApellido, "");
    assert.equal(s33.updatedByUid, "hostA");
    assert.equal((await serverDoc("34")).vehiculo, "VW Suran");
    assert.equal(c.logs[0].action, "Liberación de cochera");
    assert.match(c.logs[0].details, /Cochera 33/);
    assert.match(c.logs[0].details, /Stijn/);
    assert.match(c.logs[0].details, /MDT976/);
});

test("'Guardar todo': solo guarda cocheras editadas, un único log, el resto del servidor queda intacto", async () => {
    await serverSet("30", seed("30", { vehiculo: "Uno" }));
    await serverSet("33", seed("33", { vehiculo: "Dos" }));
    const c = await boot("hostA", "Host A");
    await waitFor(() => input(c, "33", "vehiculo").value === "Dos", "carga");
    type(c, "33", "patente", "NEW333");
    type(c, "36", "vehiculo", "Tres");
    await serverSet("30", seed("30", { vehiculo: "Uno-modificado-por-otro" }));   // otro usuario cambia la 30
    await waitFor(() => input(c, "30", "vehiculo").value === "Uno-modificado-por-otro", "sync 30");

    const r = await c.system.saveAllCocheras();
    assert.deepEqual([r.ok, r.saved, r.failed], [true, 2, 0]);
    assert.equal((await serverDoc("30")).vehiculo, "Uno-modificado-por-otro", "la 30 no se tocó");
    assert.equal((await serverDoc("33")).patente, "NEW333");
    assert.equal((await serverDoc("36")).vehiculo, "Tres");
    assert.equal(c.logs.length, 1);
    assert.equal(c.logs[0].action, "Modificación masiva de cocheras");
    assert.match(c.logs[0].details, /Cochera 33/);
    assert.match(c.logs[0].details, /Cochera 36/);
    assert.doesNotMatch(c.logs[0].details, /Cochera 30/);
});

test("las dos grillas (panel y embebida) se mantienen sincronizadas", async () => {
    const c = await boot("hostA", "Host A");
    type(c, "36", "vehiculo", "Peugeot 208", "");
    await c.system.saveCochera("36", "");
    await waitFor(() => input(c, "36", "vehiculo", "emb-").value === "Peugeot 208", "emb sincronizada");
    type(c, "36", "nombre", "Desde embebida", "emb-");
    await c.system.saveCochera("36", "emb-");
    await waitFor(() => input(c, "36", "nombre", "").value === "Desde embebida", "panel sincronizado");
});

test("re-render por snapshots no destruye inputs ni el texto en edición", async () => {
    const c = await boot("hostA", "Host A");
    const el = input(c, "30", "vehiculo");
    type(c, "30", "vehiculo", "texto a medias");
    await serverSet("33", seed("33", { vehiculo: "otro cambio" }));          // dispara snapshot
    await waitFor(() => input(c, "33", "vehiculo").value === "otro cambio", "snapshot aplicado");
    c.system.renderAll();
    c.system.renderAll();
    assert.strictEqual(input(c, "30", "vehiculo"), el, "es el MISMO nodo (no se reconstruyó)");
    assert.equal(el.value, "texto a medias");
});

test("si alguien borra el documento en el servidor, la cochera aparece libre", async () => {
    await serverSet("34", seed("34", { vehiculo: "Suran" }));
    const c = await boot("hostA", "Host A");
    await waitFor(() => input(c, "34", "vehiculo").value === "Suran", "carga");
    await env.withSecurityRulesDisabled((ctx) => deleteDoc(doc(ctx.firestore(), "cocheras_independencia", "34")));
    await waitFor(() => input(c, "34", "vehiculo").value === "", "queda libre");
});

test("migración: recupera cocheras del doc legado solo si faltan, sin pisar las existentes", async () => {
    await serverSet("34", seed("34", { vehiculo: "Dato NUEVO ya existente" }));
    const legacy = {
        cocherasMap: JSON.stringify({
            "33": { vehiculo: "VW Bora", patente: "mdt976", nombreApellido: "Stijn", updatedBy: "Sistema", updatedAt: "2026-12-01T10:00:00.000Z" },
            "34": { vehiculo: "Dato VIEJO legado", patente: "OLD" }
        }),
        "35": { vehiculo: "VW Suran", patente: "MDT979", nombreApellido: "Jose" }
    };
    const c = await boot("adm", "Admin", { readLegacy: async () => legacy });
    await waitFor(async () => (await serverDoc("33")) !== null && (await serverDoc("35")) !== null, "migración");
    const s33 = await serverDoc("33");
    assert.equal(s33.vehiculo, "VW Bora");
    assert.equal(s33.patente, "MDT976");
    assert.equal(s33.updatedByUid, "adm");
    assert.equal((await serverDoc("34")).vehiculo, "Dato NUEVO ya existente", "no se pisa lo existente");
    assert.equal(await serverDoc("30"), null, "no se crean cocheras vacías");
    await waitFor(() => c.logs.some((l) => l.action === "Migración de cocheras"), "log de migración");
});

test("el drawer abre/cierra y el botón Liberar solo aparece en cocheras ocupadas", async () => {
    await serverSet("33", seed("33", { vehiculo: "VW" }));
    const c = await boot("hostA", "Host A");
    c.system.setupWidget();
    await waitFor(() => input(c, "33", "vehiculo").value === "VW", "carga");
    assert.equal(c.doc.querySelector('#cochera-card-33 [data-action="clear"]').hidden, false);
    assert.equal(c.doc.querySelector('#cochera-card-30 [data-action="clear"]').hidden, true);
    c.doc.getElementById("cocheras-tab-btn").click();
    assert.equal(c.doc.getElementById("cocheras-drawer").hidden, false);
    c.doc.getElementById("cocheras-close-btn").click();
    assert.equal(c.doc.getElementById("cocheras-drawer").hidden, true);
});
