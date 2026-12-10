// Hook customizado que sincroniza os favoritos do usuário com o Firestore em tempo real.
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { addFavorite, listenFavorites, removeFavorite } from '../services/firestoreService';

export default function useFavorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) return undefined;
    setLoading(true);
    const unsubscribe = listenFavorites(
      user.uid,
      (items) => {
        setFavorites(items);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return unsubscribe; // cancela a escuta ao sair da tela
  }, [user]);

  const isFavorite = useCallback(
    (postId) => favorites.some((f) => f.postId === postId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (post) => {
      if (!user) return;
      if (isFavorite(post.id)) await removeFavorite(user.uid, post.id);
      else await addFavorite(user.uid, post);
    },
    [user, isFavorite]
  );

  return { favorites, loading, error, isFavorite, toggleFavorite };
}
