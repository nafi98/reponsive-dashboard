// Deprecated global monsterType service
// This file remains to avoid breaking imports. Use the module-scoped service at
// `src/pages/monster-type/service.ts` which imports the shared apiClient from
// `src/services/apiClient.ts`.

import { apiClient } from './apiClient'

export { apiClient }

export default apiClient
