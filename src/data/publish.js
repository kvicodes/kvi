// Entries marked `draft: true` show only in development (npm run dev), never
// in a production build or in the build scripts.
export const isPublished = (entry) => !entry.draft || import.meta.env?.DEV === true
