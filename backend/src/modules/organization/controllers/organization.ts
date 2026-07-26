/**
 * @deprecated This file is deprecated and will be removed in a future version.
 *
 * The canonical implementation lives at:
 * backend/src/controllers/organization.ts
 *
 * This wrapper re-exports from the canonical location for backward compatibility.
 * Please update your imports to use the canonical location directly.
 *
 * See backend/docs/module-architecture.md for the migration plan.
 */

// Re-export everything from the canonical implementation
export {
  createOrganization,
  listOrganizations,
  getOrganization,
  addMember,
  removeMember,
  switchOrganization,
} from '../../../controllers/organization';
