// Funções de autenticação com Firebase Authentication (email e senha)
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import { createUserProfile } from './firestoreService';

export async function register(name, email, password) {
  const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(user, { displayName: name.trim() });
  // Cria o documento de perfil do usuário no Firestore
  await createUserProfile(user.uid, { name: name.trim(), email: user.email });
  return user;
}

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export function logout() {
  return signOut(auth);
}

export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email.trim());
}

// Converte os códigos de erro do Firebase em mensagens em português
export function getAuthErrorMessage(error) {
  const messages = {
    'auth/invalid-email': 'E-mail inválido.',
    'auth/missing-password': 'Informe a senha.',
    'auth/weak-password': 'A senha deve ter pelo menos 6 caracteres.',
    'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/user-not-found': 'Usuário não encontrado.',
    'auth/wrong-password': 'Senha incorreta.',
    'auth/too-many-requests': 'Muitas tentativas. Tente novamente mais tarde.',
    'auth/network-request-failed': 'Sem conexão com a internet.',
    'auth/invalid-api-key': 'Firebase não configurado. Verifique o arquivo .env.',
    'auth/configuration-not-found':
      'Ative o login por e-mail/senha no Console do Firebase.',
  };
  return messages[error?.code] || error?.message || 'Ocorreu um erro inesperado.';
}
