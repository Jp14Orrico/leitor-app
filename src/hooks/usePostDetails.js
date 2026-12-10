// Hook customizado que carrega um post, seu autor e seus comentários.
import { useCallback, useEffect, useState } from 'react';
import { getPost, getUser, getCommentsByPost } from '../services/api';

export default function usePostDetails(postId) {
  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [postData, commentsData] = await Promise.all([
        getPost(postId),
        getCommentsByPost(postId),
      ]);
      const authorData = await getUser(postData.userId);
      setPost(postData);
      setComments(commentsData);
      setAuthor(authorData);
    } catch (err) {
      setError(err.message || 'Não foi possível carregar o post.');
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    load();
  }, [load]);

  return { post, author, comments, loading, error, retry: load };
}
