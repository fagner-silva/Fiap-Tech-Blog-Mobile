import type { AuthResponse } from '@/types/api';
import { ApiRawPost, Post } from '@/types/api';

const BASE_URL = 'https://techblogapi-m8yz.onrender.com/api';

async function handleResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (err) {
  }

  if (!res.ok) {
    const msg = (data && (data.message || data.error || data.msg || data.code))
      ? (data.message || data.error || data.msg || String(data.code))
      : (text || res.statusText);

    throw new Error(msg);
  }

  if (data !== null) return data as T;
  try {
    return (text ? JSON.parse(text) : null) as T;
  } catch (err) {
    return (text as unknown) as T;
  }
}

export async function getAllPosts(): Promise<Post[]> {
  const res = await fetch(`${BASE_URL}/posts/all`);
  const raw = await handleResponse<ApiRawPost[]>(res);
  return raw.map(r => ({
    id: r._id,
    title: r.titulo,
    author: r.autor,
    description: r.conteudo,
    createdAt: r.criadoEm,
  }));
}

export async function getPost(id: string): Promise<Post> {
  const res = await fetch(`${BASE_URL}/posts/${id}`);
  const raw = await handleResponse<ApiRawPost>(res);
  return {
    id: raw._id,
    title: raw.titulo,
    author: raw.autor,
    description: raw.conteudo,
    createdAt: raw.criadoEm,
  };
}


export type RegisterBody = { nome: string; email: string; senha: string; perfil: 'professor' | 'aluno' };

export async function registerUser(body: RegisterBody): Promise<any> {
  const res = await fetch(`${BASE_URL}/auth/registrar`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });

  return handleResponse<any>(res);
}
export async function searchPosts(query: string): Promise<Post[]> {
  const q = encodeURIComponent(query ?? '');
  const res = await fetch(`${BASE_URL}/posts/search?query=${q}`);
  const raw = await handleResponse<ApiRawPost[]>(res);
  return raw.map(r => ({
    id: r._id,
    title: r.titulo,
    author: r.autor,
    description: r.conteudo,
    createdAt: r.criadoEm,
  }));
}

export async function login(email: string, senha: string): Promise<AuthResponse> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha }),
  });

  return handleResponse<AuthResponse>(res);
}

export async function getAuthPosts(token: string): Promise<Post[]> {
  const res = await fetch(`${BASE_URL}/posts`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });
  const raw = await handleResponse<ApiRawPost[]>(res);
  return raw.map(r => ({ id: r._id, title: r.titulo, author: r.autor, description: r.conteudo, createdAt: r.criadoEm }));
}

export async function updatePost(token: string, id: string, body: { titulo: string; conteudo: string; autor: string; }): Promise<Post> {
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  const raw = await handleResponse<ApiRawPost>(res);
  return {
    id: raw._id,
    title: raw.titulo,
    author: raw.autor,
    description: raw.conteudo,
    createdAt: raw.criadoEm,
  };
}

export async function inactivatePost(token: string, id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });

  
  await handleResponse<any>(res);
}

export async function createPost(token: string, body: { titulo: string; conteudo: string; autor: string; }): Promise<Post> {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  const raw = await handleResponse<ApiRawPost>(res);
  return {
    id: raw._id,
    title: raw.titulo,
    author: raw.autor,
    description: raw.conteudo,
    createdAt: raw.criadoEm,
  };
}

export async function getUsers(token: string, perfil?: 'professor' | 'aluno') {
  const q = perfil ? `?perfil=${encodeURIComponent(perfil)}` : '';
  const res = await fetch(`${BASE_URL}/auth/users${q}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });

  const raw = await handleResponse<any>(res);
  
  return (raw as any[]).map(u => ({ id: u._id, nome: u.nome, email: u.email, perfil: u.perfil }));
}

export async function updateUser(token: string, id: string, body: { nome: string; email: string; senha: string }) {
  const res = await fetch(`${BASE_URL}/auth/users/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });

  return handleResponse<any>(res);
}

export async function deleteUser(token: string, id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/auth/users/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });

  await handleResponse<any>(res);
}