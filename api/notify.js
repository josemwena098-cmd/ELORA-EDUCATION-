const admin = require("firebase-admin");
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  try {
    if (!admin.apps.length) admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)), databaseURL: process.env.FIREBASE_DATABASE_URL });
    const { uid } = await admin.auth().verifyIdToken((req.headers.authorization || "").replace("Bearer ", ""));
    if (!(await admin.database().ref("admins/" + uid).get()).val()) return res.status(403).end();
    await admin.messaging().send({ topic: "papers", notification: { title: String(req.body.title).slice(0, 100), body: String(req.body.body).slice(0, 200) } });
    res.json({ ok: true });
  } catch (e) { console.error(e); res.status(500).json({ error: "Imeshindikana" }); }
};
