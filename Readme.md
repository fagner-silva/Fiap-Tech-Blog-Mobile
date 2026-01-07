# TechBlog - Mobile (React Native / Expo)

Este repositório contém a aplicação mobile do TechBlog construída com **Expo (React Native)** e TypeScript. Abaixo há um guia técnico com instruções de setup, arquitetura, fluxos principais e uso das APIs (Swagger).

---

## 📦 Requisitos

- Node.js (>= 18 recomendado)
- Yarn ou npm
- Expo CLI (instalar globalmente com `npm i -g expo-cli` ou usar `npx expo`)
- Conta no Expo / app Expo Go (opcional para testes em dispositivo físico)

---

## ⚙️ Setup inicial

1. Clone o repositório:

	 git clone <repo-url>
	 cd tech-blog-app

2. Instale dependências:

	 yarn install
	 # ou
	 npm install

3. Inicie o servidor de desenvolvimento do Expo:

	 npx expo start

4. Execute no emulador ou dispositivo via Expo Go (iOS / Android) ou emulador local.

Obs: a aplicação consome a API pública hospedada em: `https://techblogapi-m8yz.onrender.com/api`. Para mais detalhes das rotas consulte o Swagger (link abaixo).

---

## 🧭 Arquitetura da aplicação

- **Expo / React Native / TypeScript**: projeto cross-platform com tipagem estática.
- **Estrutura principal (src/)**
	- `app/` — telas e rotas do aplicativo (ex.: `index`, `login`, `register`, `add`)
	- `components/` — componentes reutilizáveis (Menu, ModalPost, PostForm, ModalUsers, etc.)
	- `services/` — integração com API (`api.ts`) e helpers de auth (`auth.ts`)
	- `hooks/` — hooks customizados (ex.: `useDebounce`)
	- `styles/` — temas e paleta de cores
	- `types/` — tipos TypeScript para API e modelos

- **Autenticação**: fluxo baseado em JWT. Tokens são salvos em SecureStore (mobile) ou localStorage (web). O helper `src/services/auth.ts` oferece `saveToken`, `getToken`, `removeToken` e `decodeToken`.

- **Controle de permissões**: os perfis `professor` e `aluno` existem na API. Algumas rotas/actions são restritas a professores (ex.: criar/editar/excluir posts, registrar/gerenciar usuários). A verificação é feita no cliente usando `isProfessorToken(token)` e o backend também reforça as permissões.

---

## 🔌 Integração com API

- Base URL: `https://techblogapi-m8yz.onrender.com/api`
- Endpoints principais usados:
	- `POST /auth/login` — autenticação (retorna JWT)
	- `POST /auth/registrar` — cria usuário (professor-only UI)
	- `GET /posts/all` — posts públicos
	- `GET /posts` — posts autenticados (professores)
	- `POST /posts` — criar post (professor)
	- `PUT /posts/{id}` — atualizar post (professor)
	- `DELETE /posts/{id}` — inativar post (professor)
	- `GET /auth/users` — lista de usuários (professor)
	- `PATCH /auth/users/{id}` — editar usuário (professor)
	- `DELETE /auth/users/{id}` — excluir usuário (professor)

Consulte a documentação oficial do Swagger para detalhes de payloads e respostas:

👉 https://techblogapi-m8yz.onrender.com/api-docs/#/

---

## 🧩 Fluxos e comportamento importantes

- **Login**: a tela de login aceita tanto alunos quanto professores; após o login o token é armazenado e usado para chamadas autenticadas. Perfis alunos não verão ações de gerenciamento.
- **Menu**: exibe o nome do usuário (derivado do payload do token — `name` ou `nome`), itens de professor apenas para perfis `professor`.
- **Posts**:
	- Alunos: vêem apenas posts públicos (`GET /posts/all`).
	- Professores: acessam posts autenticados (`GET /posts`) e podem criar, editar e excluir.
- **Administração de usuários**: há uma modal de lista de usuários disponível no menu para professores (filtro por `perfil`), cada usuário pode ser editado (PATCH) ou excluído (DELETE).

---

