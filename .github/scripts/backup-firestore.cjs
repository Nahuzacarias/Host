/* eslint-disable no-console */
const fs = require("fs");
const path = require("path");
const admin = require("firebase-admin");

const COLLECTIONS = [
  "table_passwords",
  "novedades",
  "novedades_logs",
  "cocheras_independencia",
  "users",
  "admin_logs"
];

function serializeFirestoreValue(value) {
  if (value === null || value === undefined) return value;
  if (typeof value.toDate === "function") {
    return value.toDate().toISOString();
  }
  if (Array.isArray(value)) {
    return value.map(serializeFirestoreValue);
  }
  if (typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = serializeFirestoreValue(v);
    }
    return out;
  }
  return value;
}

async function main() {
  const rawCreds = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!rawCreds || !rawCreds.trim()) {
    throw new Error(
      "Falta el secret FIREBASE_SERVICE_ACCOUNT en GitHub Actions."
    );
  }

  const serviceAccount = JSON.parse(rawCreds);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });

  const db = admin.firestore();
  const dateStamp = new Date().toISOString().slice(0, 10);
  const outDir = path.resolve(process.cwd(), "backups", dateStamp);
  fs.mkdirSync(outDir, { recursive: true });

  const summary = {
    projectId: serviceAccount.project_id || "hostippa",
    exportedAt: new Date().toISOString(),
    collections: {}
  };

  for (const colName of COLLECTIONS) {
    const snapshot = await db.collection(colName).get();
    const docs = [];
    snapshot.forEach((docSnap) => {
      docs.push({
        id: docSnap.id,
        ...serializeFirestoreValue(docSnap.data())
      });
    });

    const filePath = path.join(outDir, `${colName}.json`);
    fs.writeFileSync(filePath, JSON.stringify(docs, null, 2), "utf8");
    summary.collections[colName] = docs.length;
    console.log(`Exportada colección "${colName}": ${docs.length} documentos.`);
  }

  fs.writeFileSync(
    path.join(outDir, "_summary.json"),
    JSON.stringify(summary, null, 2),
    "utf8"
  );
  console.log("Backup completado en:", outDir);
}

main().catch((err) => {
  console.error("Error ejecutando backup de Firestore:", err);
  process.exit(1);
});
