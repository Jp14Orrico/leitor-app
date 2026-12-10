// Leitura e gravação dos dados do usuário no Firebase Firestore
//
// Estrutura:
//   users/{uid}                    -> perfil (nome, email, bio, criadoEm)
//   users/{uid}/favorites/{postId} -> posts favoritos
//   users/{uid}/history/{postId}   -> posts visualizados recentemente
import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../../firebaseConfig';

const userRef = (uid) => doc(db, 'users', uid);
const favoritesRef = (uid) => collection(db, 'users', uid, 'favorites');
const historyRef = (uid) => collection(db, 'users', uid, 'history');

// ---------- Perfil ----------
export function createUserProfile(uid, data) {
  return setDoc(
    userRef(uid),
    { bio: '', ...data, createdAt: serverTimestamp() },
    { merge: true }
  );
}

export async function getUserProfile(uid) {
  const snapshot = await getDoc(userRef(uid));
  return snapshot.exists() ? snapshot.data() : null;
}

export function updateUserProfile(uid, data) {
  return setDoc(userRef(uid), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

// ---------- Favoritos ----------
export function addFavorite(uid, post) {
  return setDoc(doc(favoritesRef(uid), String(post.id)), {
    postId: post.id,
    title: post.title,
    body: post.body,
    userId: post.userId,
    savedAt: serverTimestamp(),
  });
}

export function removeFavorite(uid, postId) {
  return deleteDoc(doc(favoritesRef(uid), String(postId)));
}

// Escuta os favoritos em tempo real. Retorna a função para cancelar a escuta.
export function listenFavorites(uid, onChange, onError) {
  const q = query(favoritesRef(uid), orderBy('savedAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => onChange(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  );
}

// ---------- Histórico ----------
export function addToHistory(uid, post) {
  return setDoc(doc(historyRef(uid), String(post.id)), {
    postId: post.id,
    title: post.title,
    viewedAt: serverTimestamp(),
  });
}

export function listenHistory(uid, onChange, onError, max = 10) {
  const q = query(historyRef(uid), orderBy('viewedAt', 'desc'), limit(max));
  return onSnapshot(
    q,
    (snapshot) => onChange(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  );
}
