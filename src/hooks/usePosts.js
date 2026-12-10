// Hook customizado que busca os posts e autores na API JSONPlaceholder.
// Controla os estados de carregamento (loading), atualização (refreshing) e erro.
import { useCallback, useEffect, useState } from 'react';
import { getPosts, getUsers } from '../services/api';

export default function usePosts() {
  const [posts, setPosts] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      // As duas requisições rodam em paralelo
      const [postsData, usersData] = await Promise.all([getPosts(), getUsers()]);
      const authorsById = Object.fromEntries(usersData.map((u) => [u.id, u]));
      setAuthors(usersData);
      setPosts(postsData.map((p) => ({ ...p, author: authorsById[p.userId] })));
    } catch (err) {
      setError(err.message || 'Não foi possível carregar os posts.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {
    posts,
    authors,
    loading,
    refreshing,
    error,
    refresh: () => load(true),
    retry: () => load(false),
  };
}
