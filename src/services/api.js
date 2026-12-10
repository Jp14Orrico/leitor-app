// Serviço de acesso à API pública JSONPlaceholder
// Documentação: https://jsonplaceholder.typicode.com/
const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao acessar a API`);
  }
  return response.json();
}

export const getPosts = () => request('/posts');

export const getUsers = () => request('/users');

export const getPost = (id) => request(`/posts/${id}`);

export const getUser = (id) => request(`/users/${id}`);

export const getCommentsByPost = (postId) => request(`/posts/${postId}/comments`);
