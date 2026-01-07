export type ApiRawPost = {
  _id: string;
  titulo: string;
  conteudo: string;
  autor: string;
  criadoEm?: string;
  atualizadoEm?: string;
  status?: string;
};

export type Post = {
  id: string;
  title: string;
  author: string;
  description: string;
  createdAt?: string;
};

export type AuthResponse = {
  token: string;
};

export type JwtPayload = {
  id: string;
  perfil: string;
  email: string;
  iat?: number;
  exp?: number;
};

export type ApiRawUser = {
  _id: string;
  nome: string;
  email: string;
  perfil: 'professor' | 'aluno';
};

export type User = {
  id: string;
  nome: string;
  email: string;
  perfil: 'professor' | 'aluno';
};