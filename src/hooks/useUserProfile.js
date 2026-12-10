// Hook customizado que lê/atualiza o perfil do usuário e o histórico de posts vistos.
import { useCallback, useEffect, useState } from 'react';
import { updateProfile } from 'firebase/auth';
import { useAuth } from './useAuth';
import {
  getUserProfile,
  listenHistory,
  updateUserProfile,
} from '../services/firestoreService';

export default function useUserProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Carrega o perfil uma vez
  useEffect(() => {
    if (!user) return;
    let active = true;
    setLoading(true);
    // Dados básicos do Firebase Auth, usados se o documento ainda não existir (ou sem conexão)
    const base = { name: user.displayName || '', email: user.email, bio: '' };
    getUserProfile(user.uid)
      .then((data) => active && setProfile({ ...base, ...data }))
      .catch((err) => {
        if (!active) return;
        setProfile(base);
        setError(err.message);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [user]);

  // Histórico em tempo real
  useEffect(() => {
    if (!user) return undefined;
    return listenHistory(user.uid, setHistory, (err) => setError(err.message));
  }, [user]);

  const saveProfile = useCallback(
    async (changes) => {
      if (!user) return;
      setSaving(true);
      try {
        await updateUserProfile(user.uid, { ...changes, email: user.email });
        if (changes.name) await updateProfile(user, { displayName: changes.name });
        setProfile((prev) => ({ ...prev, ...changes }));
      } finally {
        setSaving(false);
      }
    },
    [user]
  );

  return { profile, history, loading, saving, error, saveProfile };
}
