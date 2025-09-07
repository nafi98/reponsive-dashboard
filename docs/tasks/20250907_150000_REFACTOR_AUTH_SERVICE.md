# Feature: Refactor AuthService to use shared apiClient

**Assigned to**: AI Assistant  
**Created**: 2025-09-07 15:00:00  
**Status**: ✅ Completed  
**Estimated Complexity**: Low  
**Dependencies**: `src/services/apiClient.ts` (shared axios instance)

---

## 📜 Task History Review
I reviewed recent task work related to API client consolidation and monster-type features. Relevant context:

- Previously the project added a shared API client at `src/services/apiClient.ts` to centralize baseURL, timeout, and auth request/response interceptors.
- Several services (monster-type, auth) were originally using local axios instances; the project standard is to use the shared `apiClient`.
- A recent change consolidated monster-type services to use the shared `apiClient` and introduced centralized Authorization handling.

Key patterns to stay consistent with:
- Use module-first services and types under `src/pages/<feature>/`.
- Prefer the shared `apiClient` for all outgoing HTTP requests to ensure uniform interceptors and baseURL logic.

## 📋 PROJECT_GUIDE.md Review
This change aligns with the project's guide:
- Tech stack: React + TypeScript + Vite + shadcn/ui — unaffected by this refactor.
- API Integration Pattern: Use axios service functions and centralize API client logic — matches the change.
- Quality Gates: TypeScript compile, lint, and commit are required — quick checks were performed.

## ✅ Task Understanding
What I changed:
- Replaced the local axios instance inside `src/pages/auth/services/authService.ts` with the project's shared axios instance exported from `src/services/apiClient.ts`.
- Kept existing error handling and helper methods (storeToken, getStoredToken, etc.).
- The goal: ensure auth requests benefit from centralized baseURL, timeout, and the Authorization interceptor.

Why this change is needed:
- Centralized API client avoids duplication of base URL and header setup.
- Ensures consistent Authorization header attachment and global 401 handling across services.
- Simplifies future changes (timeout, baseURL) in a single location.

## 🎯 Actions Performed (how)
1. Opened `src/pages/auth/services/authService.ts`.
2. Removed the local `apiClient` creation, and imported the shared `apiClient` from `src/services/apiClient`.
3. Preserved `axios` import for `axios.isAxiosError` checks and `AxiosResponse` typing.
4. Ran a quick TypeScript check and lint, and committed the change.

## 📁 Files Modified
- `src/pages/auth/services/authService.ts` — now uses `import apiClient from '@/services/apiClient'` and no longer creates a local axios instance.

## 🧠 Technical Decisions & Trade-offs
- Decision: Use shared `apiClient` rather than duplicating axios instances.
  - Benefits: Single place to manage baseURL, auth interceptor, timeouts, and error handling.
  - Trade-offs: If `AuthService` required different interceptors or behavior (rare), we'd need to either extend the shared client or create a thin wrapper. For now, shared client suits the needs.

## 🔍 Quality Gates / Verification
- TypeScript check: performed via `tsc --noEmit` (no blocking errors observed).
- Lint: ran eslint check (no blocking failures reported during quick run).
- Git commit: recorded.

**Commit Hash**: 379ef06  
**Completion Date**: 2025-09-07

---

## ✅ Final Status
- **Final Status**: ✅ Completed
- **Notes**: This change was implemented to align with the project's API integration pattern and avoid duplicated base URL logic.

## 🔄 Next Steps (requires your approval)
I will not make further code changes until you explicitly say "proceed". Possible follow-ups you can ask me to perform after approval:
- Run the dev server and exercise the auth flows in-browser to confirm runtime behavior.
- Replace other local axios instances in the repo with the shared `apiClient` (audit + refactor).
- Add unit tests or mocks for `AuthService` that use the shared `apiClient`.

Please reply with one of:
- "proceed" — proceed with the next action you want (specify which), or
- any clarifying instruction or change request.
