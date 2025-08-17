# Task List App (TypeScript + React)

A simple task management app built with **React, TypeScript, React-Bootstrap, and Auth0**.  
Features include task creation, editing, deletion, list organization, and secure authentication.

---

## 🚀 Features
- **Dashboard:** View all tasks or filter by list.
- **Task Management:** Create, edit, toggle complete, and delete tasks.
- **Task Details:** View individual task info with badges for list/completion status.
- **Lists:** Organize tasks into custom lists, with counts per list.
- **Auth0 Authentication:** Login, signup, logout, profile page, protected routes.
- **Validation & Error Handling:** Required task title, error pages, redirects on login errors.
- **TypeScript Safety:** Strongly typed context, hooks, and components.

---

## 🛠️ Tech Stack
- React 18 + Vite
- TypeScript
- React-Bootstrap
- Auth0 React SDK
- React Router DOM

---

## ⚙️ Setup

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd task-list
2. Install dependencies
bash
Copy
Edit
npm install
3. Create environment file
Copy .env.example into .env and fill in your Auth0 values:

bash
Copy
Edit
cp .env.example .env
4. Run locally
bash
Copy
Edit
npm run dev
Open http://localhost:5173 in your browser.

🔑 Environment Variables
See .env.example:

env
Copy
Edit
VITE_AUTH0_DOMAIN=your-tenant.us.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
VITE_AUTH0_AUDIENCE=
Domain: From Auth0 → Applications → Settings → Domain

Client ID: From Auth0 → Applications → Settings

Audience: (optional) if using APIs

⚠️ Also add callback URL in your Auth0 dashboard:

http://localhost:5173/callback

<your-deployed-url>/callback

📂 Project Structure
bash
Copy
Edit
src/
  components/     # NavBar, Auth0 provider, buttons, TaskContext, ListColumn
  pages/          # HomePage, Dashboard, TaskForm, TaskDetails, Profile, Auth pages
  App.tsx         # App routes
  main.tsx        # Entry point
📖 How it Works
Context API manages tasks globally (TaskContext.tsx).

TaskFormPage handles both new task creation and editing.

AuthenticationGuard protects private routes (dashboard, profile, tasks).

Auth0ProviderWithNavigate wraps the app to handle redirects.

ErrorPage & CallbackPage catch login and routing errors.

✅ Rubric Coverage
Task Dashboard, Details, Creation/Editing Pages

Auth0 Authentication & Authorization

Context API with typed hooks

TypeScript integration with interfaces & type safety

Error handling & validation

Documentation (this README + .env.example)