// Pruebas de seguridad de firestore.rules para la colección de cocheras.
// Se ejecutan contra el emulador de Firestore con las reglas REALES del repo.
import { initializeTestEnvironment, assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, setDoc, getDoc, deleteDoc, getDocs, collection } from "firebase/firestore";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test, before, after, beforeEach } from "node:test";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RULES = fs.readFileSync(path.resolve(__dirname, "..", "firestore.rules"), "utf8");

let env;

before(async () => {
    env = await initializeTestEnvironment({ projectId: "demo-ippa", firestore: { rules: RULES } });
});
after(async () => { await env.cleanup(); });

beforeEach(async () => {
    await env.clearFirestore();
    await env.withSecurityRulesDisabled(async (ctx) => {
        const db = ctx.firestore();
        const base = { createdAt: "2026-01-01T00:00:00.000Z" };
        await setDoc(doc(db, "users/hostA"), { uid: "hostA", email: "hosta@ippa.local", username: "hosta", displayName: "Host A", role: "host", status: "active", ...base });
        await setDoc(doc(db, "users/hostB"), { uid: "hostB", email: "hostb@ippa.local", username: "hostb", displayName: "Host B", role: "host", status: "active", ...base });
        await setDoc(doc(db, "users/pend"), { uid: "pend", email: "pend@ippa.local", username: "pend", displayName: "Pendiente", role: "host", status: "pending", ...base });
        await setDoc(doc(db, "users/adm"), { uid: "adm", email: "adm@ippa.local", username: "adm", displayName: "Admin", role: "admin", status: "active", ...base });
    });
});

const asUser = (uid) => env.authenticatedContext(uid, { email: `${uid.toLowerCase()}@ippa.local` }).firestore();

function cochera(id, uid, over = {}) {
    return {
        id,
        numero: parseInt(id, 10),
        vehiculo: "Toyota Corolla",
        patente: "AB123CD",
        nombreApellido: "Juan Perez",
        departamento: "14D",
        fechaCheckout: "2026-12-31",
        updatedAt: "2026-12-30T12:00:00.000Z",
        updatedBy: "Host A",
        updatedByUid: uid,
        ...over
    };
}
const ref = (db, id) => doc(db, "cocheras_independencia", id);

test("sin sesión: no puede leer ni escribir cocheras", async () => {
    const db = env.unauthenticatedContext().firestore();
    await assertFails(getDoc(ref(db, "30")));
    await assertFails(setDoc(ref(db, "30"), cochera("30", "x")));
});

test("usuario activo puede crear y actualizar una cochera válida", async () => {
    const db = asUser("hostA");
    await assertSucceeds(setDoc(ref(db, "30"), cochera("30", "hostA")));
    await assertSucceeds(setDoc(ref(db, "30"), cochera("30", "hostA", { vehiculo: "Fiat Cronos" })));
});

test("cualquier usuario activo puede modificar la cochera de otro (sin restricción de rol)", async () => {
    await assertSucceeds(setDoc(ref(asUser("hostA"), "33"), cochera("33", "hostA")));
    await assertSucceeds(setDoc(ref(asUser("hostB"), "33"), cochera("33", "hostB", { updatedBy: "Host B" })));
});

test("usuario autenticado puede leer y listar cocheras", async () => {
    await assertSucceeds(setDoc(ref(asUser("hostA"), "30"), cochera("30", "hostA")));
    await assertSucceeds(getDoc(ref(asUser("hostB"), "30")));
    await assertSucceeds(getDocs(collection(asUser("hostB"), "cocheras_independencia")));
});

test("usuario pendiente NO puede escribir cocheras", async () => {
    await assertFails(setDoc(ref(asUser("pend"), "30"), cochera("30", "pend")));
});

test("usuario sin documento en /users NO puede escribir cocheras", async () => {
    await assertFails(setDoc(ref(asUser("ghost"), "30"), cochera("30", "ghost")));
});

test("updatedByUid es obligatorio y debe ser el uid real (anti-suplantación)", async () => {
    const db = asUser("hostA");
    const noUid = cochera("30", "hostA");
    delete noUid.updatedByUid;
    await assertFails(setDoc(ref(db, "30"), noUid));
    await assertFails(setDoc(ref(db, "30"), cochera("30", "hostB")));
});

test("rechaza ids de cochera inexistentes", async () => {
    await assertFails(setDoc(ref(asUser("hostA"), "99"), cochera("99", "hostA", { numero: 99 })));
});

test("rechaza id/numero inconsistentes con el documento", async () => {
    const db = asUser("hostA");
    await assertFails(setDoc(ref(db, "30"), cochera("30", "hostA", { id: "33" })));
    await assertFails(setDoc(ref(db, "30"), cochera("30", "hostA", { numero: 33 })));
    await assertFails(setDoc(ref(db, "30"), cochera("30", "hostA", { numero: "30" })));
});

test("rechaza campos extra y tipos/longitudes inválidos", async () => {
    const db = asUser("hostA");
    await assertFails(setDoc(ref(db, "30"), cochera("30", "hostA", { cocherasMap: "{}" })));
    await assertFails(setDoc(ref(db, "30"), cochera("30", "hostA", { patente: "X".repeat(31) })));
    await assertFails(setDoc(ref(db, "30"), cochera("30", "hostA", { vehiculo: 123 })));
    await assertFails(setDoc(ref(db, "30"), cochera("30", "hostA", { vehiculo: "V".repeat(151) })));
});

test("rechaza documentos incompletos (faltan campos obligatorios)", async () => {
    const db = asUser("hostA");
    const partial = cochera("30", "hostA");
    delete partial.patente;
    await assertFails(setDoc(ref(db, "30"), partial));
});

test("solo administradores pueden borrar cocheras", async () => {
    await assertSucceeds(setDoc(ref(asUser("hostA"), "30"), cochera("30", "hostA")));
    await assertFails(deleteDoc(ref(asUser("hostA"), "30")));
    await assertSucceeds(deleteDoc(ref(asUser("adm"), "30")));
});

test("AUDITORÍA: el documento legado users/cocheras_independencia es ilegible para hosts y no se puede escribir", async () => {
    await env.withSecurityRulesDisabled(async (ctx) => {
        await setDoc(doc(ctx.firestore(), "users/cocheras_independencia"), { cocherasMap: "{}" });
    });
    // un host no puede leerlo (por eso el listener viejo caía a "Modo Local")
    await assertFails(getDoc(doc(asUser("hostA"), "users/cocheras_independencia")));
    // ni siquiera un admin puede escribirlo con la forma que usaba el código viejo
    await assertFails(setDoc(doc(asUser("adm"), "users/cocheras_independencia"), {
        cocherasMap: "{}", "30": cochera("30", "adm"), updatedAt: "2026-12-30T12:00:00.000Z"
    }, { merge: true }));
});
