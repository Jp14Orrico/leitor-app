# 📰 LeitorApp — React Native + Firebase

Aplicativo mobile desenvolvido em **React Native (Expo)** que consome a API pública **JSONPlaceholder** para exibir uma lista de posts, permite filtrar, buscar e ver detalhes de cada post, e usa o **Firebase** para autenticação e para salvar os dados do usuário (perfil, favoritos e histórico de leitura).

---

## 📸 Telas

| Login | Registro | Dashboard | Detalhes | Drawer |
|:---:|:---:|:---:|:---:|:---:|
| ![Login](docs/login.png) | ![Registro](docs/register.png) | ![Dashboard](docs/dashboard.png) | ![Detalhes](docs/details.png) | ![Drawer](docs/drawer.png) |

---

## ✅ Requisitos atendidos

| # | Requisito | Onde foi implementado |
|---|-----------|-----------------------|
| 1 | **Hooks** — `useState`, `useEffect` e hooks customizados, sem classes | Todos os componentes são funcionais. Hooks customizados em `src/hooks/`: `useAuth`, `usePosts`, `usePostDetails`, `useFavorites`, `useUserProfile`, `useDebounce` |
| 2 | **React Navigation** com Stack e Drawer | `src/navigation/AuthStack.js` (Stack: Login → Registro), `src/navigation/AppStack.js` (Stack: Drawer → Detalhes), `src/navigation/AppDrawer.js` (Drawer) |
| 3 | **Loading** com `ActivityIndicator` controlado por `useState` | `src/components/Loading.js`, usado enquanto a API, o Firestore ou a sessão carregam. Os estados `loading`/`refreshing` ficam nos hooks (`usePosts`, `usePostDetails`, `useFavorites`, `useUserProfile`) |
| 4 | **Telas**: Login/Registro, Dashboard, Detalhes, Perfil | `src/screens/LoginScreen.js`, `RegisterScreen.js`, `DashboardScreen.js`, `DetailsScreen.js`, `ProfileScreen.js` e extra `FavoritesScreen.js` |
| 5 | **API pública** em lista, com interação | JSONPlaceholder (`src/services/api.js`). Lista em `FlatList` com **busca por texto**, **filtro por autor**, **filtro de favoritos**, **puxar para atualizar** e **toque para ver detalhes** (post + autor + comentários) |
| 6 | **Firebase Authentication + Firestore** | Login/registro/recuperação de senha com e-mail e senha (`src/services/authService.js`). Perfil, favoritos e histórico gravados e lidos no Firestore em tempo real (`src/services/firestoreService.js`). Sessão persistida com AsyncStorage |
| 7 | **Drawer** com ícones e nomes claros | Itens **Início**, **Favoritos**, **Perfil** e **Sair**, com ícones Ionicons e cabeçalho com avatar/nome/e-mail (`src/components/CustomDrawerContent.js`) |

---

## 🧭 Fluxo de navegação

```
App.js
└── AuthProvider (useAuth)
    └── RootNavigator
        ├── [deslogado] AuthStack (Stack)
        │     ├── Login
        │     └── Register
        └── [logado] AppStack (Stack)
              ├── Main → AppDrawer (Drawer)
              │     ├── Início     (Dashboard)
              │     ├── Favoritos
              │     ├── Perfil
              │     └── Sair       (logout com confirmação)
              └── Details          (aberta a partir de Início, Favoritos ou Histórico do Perfil)
```

A troca entre as áreas pública e logada é automática: o hook `useAuth` escuta o `onAuthStateChanged` do Firebase e o `RootNavigator` renderiza a Stack correta.

---

## 📁 Estrutura de pastas

```
/src
  /components      Componentes reutilizáveis (Loading, PostCard, TextField, FilterChips, Drawer...)
  /screens         Telas (Login, Register, Dashboard, Details, Favorites, Profile)
  /navigation      RootNavigator, AuthStack, AppStack, AppDrawer
  /services        api.js (JSONPlaceholder), authService.js, firestoreService.js
  /hooks           Hooks customizados
  theme.js         Cores e espaçamentos
App.js             Ponto de entrada
firebaseConfig.js  Inicialização do Firebase (Auth + Firestore)
firestore.rules    Regras de segurança do Firestore
.env.example       Modelo das variáveis de ambiente do Firebase
```

### Estrutura dos dados no Firestore

```
users/{uid}                     → { name, email, bio, createdAt, updatedAt }
users/{uid}/favorites/{postId}  → { postId, title, body, userId, savedAt }
users/{uid}/history/{postId}    → { postId, title, viewedAt }
```

---

## 🛠️ Tecnologias

- Expo SDK 58 / React Native 0.88 / React 19
- React Navigation 7 (`native-stack` e `drawer`)
- Firebase JS SDK 13 (Authentication + Firestore)
- AsyncStorage (persistência da sessão)
- @expo/vector-icons (Ionicons)
- API: [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

---

## 🚀 Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 20 ou superior
- App **Expo Go** no celular (Android ou iOS) **ou** um emulador Android / simulador iOS
- Uma conta no [Firebase](https://console.firebase.google.com/)

### 1. Clonar e instalar

```bash
git clone https://github.com/SEU-USUARIO/leitor-app.git
cd leitor-app
npm install
```

### 2. Configurar o Firebase

1. Acesse o [Console do Firebase](https://console.firebase.google.com/) e clique em **Adicionar projeto**.
2. Em **Authentication → Método de login**, ative **E-mail/senha**.
3. Em **Firestore Database**, clique em **Criar banco de dados** (pode iniciar em modo de produção).
4. Na aba **Regras** do Firestore, cole o conteúdo do arquivo [`firestore.rules`](firestore.rules) e publique.
5. Em **Configurações do projeto → Seus apps**, adicione um app **Web** (ícone `</>`) e copie os valores do objeto `firebaseConfig`.
6. Na raiz do projeto, copie o arquivo de exemplo e preencha com esses valores:

```bash
cp .env.example .env
```

```env
EXPO_PUBLIC_FIREBASE_API_KEY=AIza...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=seu-projeto
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=000000000000
EXPO_PUBLIC_FIREBASE_APP_ID=1:000000000000:web:xxxxxxxx
```

> Se o `.env` não estiver preenchido, o app abre uma tela avisando que o Firebase não foi configurado.

### 3. Rodar

```bash
npx expo start -c
```

- Pressione `w` para abrir no **navegador do computador** (ou rode direto `npx expo start --web`);
- ou escaneie o QR Code com o app **Expo Go** no celular.

> Dica: no navegador, aperte **F12** e depois **Ctrl+Shift+M** para ver o app no formato de celular.

---

## 🧪 Roteiro de teste

1. Na tela de Login, toque em **Criar conta**, preencha os dados e cadastre-se → o app abre a Dashboard (o perfil é criado no Firestore).
2. Na **Dashboard**, observe o indicador de carregamento enquanto a API responde; use a **busca** e os **filtros** por autor; puxe a lista para baixo para atualizar.
3. Toque na ⭐ de alguns posts → eles aparecem em **Favoritos** (menu lateral) e na coleção `favorites` do Firestore.
4. Toque em um post para abrir os **Detalhes** (autor e comentários vindos da API). O post entra no **Histórico** do Perfil.
5. Abra **Perfil**, edite nome e bio e salve → os dados são atualizados no Firestore.
6. Feche e reabra o app → a sessão continua ativa e favoritos/histórico são recarregados do Firebase.
7. Use **Sair** no menu lateral para fazer logout.

---

## 📄 Relatório

**Objetivo.** Construir um app mobile com React Native que integre navegação em pilha e menu lateral, consumo de API pública e persistência remota com Firebase, usando apenas componentes funcionais e hooks.

**Decisões de arquitetura.**
- **Separação em camadas:** as telas (`screens`) não acessam a API nem o Firebase diretamente; elas usam hooks customizados (`hooks`), que por sua vez chamam os serviços (`services`). Isso deixa as telas simples e a lógica reaproveitável — por exemplo, `useFavorites` é usado na Dashboard, Detalhes, Favoritos e Perfil.
- **Autenticação global via Context:** `useAuth` expõe o usuário logado para todo o app e controla qual navegador é exibido, sem precisar de `navigation.navigate` após login/logout.
- **Stack + Drawer combinados:** o Drawer fica dentro de uma Stack, o que permite abrir a tela de Detalhes "por cima" do menu a partir de qualquer seção, com botão de voltar.
- **Firestore em tempo real:** favoritos e histórico usam `onSnapshot`, então qualquer alteração aparece imediatamente em todas as telas. Cada usuário tem seus dados em `users/{uid}`, protegidos pelas regras em `firestore.rules`.
- **Estados de carregamento e erro:** todas as telas que dependem de dados remotos tratam três estados (carregando com `ActivityIndicator`, erro com botão "Tentar novamente" e lista vazia).
- **Busca com debounce:** o hook `useDebounce` evita refiltrar a lista a cada tecla digitada.

**Dificuldades e soluções.**
- *Sessão perdida ao fechar o app:* resolvido inicializando o Firebase Auth com `getReactNativePersistence(AsyncStorage)`.
- *Chaves do Firebase no código:* movidas para variáveis de ambiente `EXPO_PUBLIC_*` em um `.env` que não vai para o GitHub (`.gitignore`).
- *Mensagens de erro do Firebase em inglês:* convertidas para português em `getAuthErrorMessage`.

**Possíveis melhorias.** Login com Google, modo escuro, cache offline dos posts e testes automatizados.
