/**
 * filter.js — Pure filter functions for search and category filtering.
 */

/**
 * Filters items by a case-insensitive search query against `title` and `description`.
 * Returns the full array when query is an empty string.
 *
 * @param {string} query
 * @param {Array<{title: string, description?: string}>} items
 * @returns {Array}
 */
export function applySearch(query, items) {
  if (query === '') return items;
  const lower = query.toLowerCase();
  return items.filter(item => {
    const inTitle = item.title?.toLowerCase().includes(lower) ?? false;
    const inDesc = item.description?.toLowerCase().includes(lower) ?? false;
    return inTitle || inDesc;
  });
}

/**
 * Filters courses by an exact category match (case-sensitive).
 * Returns the full array when category is 'all'.
 *
 * @param {string} category
 * @param {Array<{category: string}>} courses
 * @returns {Array}
 */
export function applyCategoryFilter(category, courses) {
  if (category === 'all') return courses;
  return courses.filter(course => course.category === category);
}
