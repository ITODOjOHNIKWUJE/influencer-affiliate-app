// Firebase Admin stub for verifying ID tokens
const admin = require('firebase-admin');

// Initialize only once
if (!admin.apps.length) {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_PRIVATE_KEY || '';
  // Replace escaped newlines (if present)
  privateKey = privateKey.replace(/\\n/g, '\n');

  if (projectId && clientEmail && privateKey) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey
      })
    });
  } else {
    console.warn('Firebase admin not initialized — set FIREBASE_* env vars to enable auth.');
  }
}

async function verifyIdToken(idToken) {
  if (!admin.apps.length) throw new Error('Firebase admin not initialized');
  const decoded = await admin.auth().verifyIdToken(idToken);
  return decoded;
}

module.exports = { verifyIdToken };
