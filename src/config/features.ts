/**
 * Feature flags for functionality that is implemented but not part of the
 * current release.
 *
 * The projects section is kept in the codebase and can be enabled later by
 * setting `VITE_ENABLE_PROJECTS=true` (see `.env.example`). Anything other
 * than `true` or `1` leaves the feature disabled.
 */
const isEnabled = (value: string | undefined): boolean => {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === "true" || normalized === "1";
};

export const isProjectsEnabled = (): boolean =>
  isEnabled(import.meta.env.VITE_ENABLE_PROJECTS as string | undefined);
