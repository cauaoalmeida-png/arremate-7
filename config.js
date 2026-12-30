// Cole na linha marcada o bloco que o Firebase mostra, de "const firebaseConfig = {" até "};"
// Esses dados identificam o projeto e ficam visíveis em qualquer site com Firebase.
// Quem protege o progresso de cada pessoa são as regras do arquivo firestore.rules.

// ↓↓↓ cole aqui ↓↓↓
const firebaseConfig = {
  apiKey: "AIzaSyB90vXcTghU7YiZkkcJ0KOsd3ZYiO1Ol10",
  authDomain: "arremate-7.firebaseapp.com",
  projectId: "arremate-7",
  storageBucket: "arremate-7.firebasestorage.app",
  messagingSenderId: "588545773344",
  appId: "1:588545773344:web:a7016801f3a9cb68ec1145"
};

// ↑↑↑ cole aqui ↑↑↑

if (typeof firebaseConfig !== 'undefined') window.FIREBASE_CONFIG = firebaseConfig;
