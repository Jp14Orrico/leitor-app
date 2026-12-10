// Configuração e inicialização do Firebase (Authentication + Firestore).
// As chaves vêm de variáveis de ambiente EXPO_PUBLIC_* definidas no arquivo .env
// (veja .env.example e o README para o passo a passo).
import { Platform } from 'react-native';
import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

let app = null;
let auth = null;
let db = null;

// Sem as chaves o Firebase lança erro ao iniciar; nesse caso o App.js
// mostra uma tela explicando como configurar o arquivo .env.
if (isFirebaseConfigured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);

  // No celular, a sessão do usuário é salva no AsyncStorage para que ele
  // continue logado ao fechar e abrir o app. Na web o Firebase usa o padrão do navegador.
  if (Platform.OS === 'web') {
    auth = getAuth(app);
  } else {
    try {
      auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });
    } catch {
      // initializeAuth só pode ser chamado uma vez (ex.: durante o Fast Refresh)
      auth = getAuth(app);
    }
  }

  db = getFirestore(app);
}

export { app, auth, db };
