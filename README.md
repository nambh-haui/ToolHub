# ToolHub

ToolHub is organized as a small monorepo:

- `frontend/` contains the Angular 21 website. See [frontend/README.md](./frontend/README.md)
  for requirements, setup, and available commands.
- `backend/` is reserved for a future backend service. The current website does
  not require an API or backend.

Use Node.js `22.23.5` as pinned in `.nvmrc`. Run frontend commands from the
`frontend/` directory:

```powershell
cd frontend
npm ci
npm start
```
