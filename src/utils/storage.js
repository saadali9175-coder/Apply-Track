
const STORAGE_KEY = "applytrack_applications_v1";

export function loadApplications() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) return null;

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    console.error("Could not read saved applications:", error);
    return null;
  }
}

export function saveApplications(applications) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  } catch (error) {
    console.error("Could not save applications:", error);
  }
}

export function createId() {
  return globalThis.crypto?.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
