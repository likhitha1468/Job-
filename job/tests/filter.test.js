import { describe, it, expect } from 'vitest';
import { applySearch, applyCategoryFilter } from '../js/filter.js';

const courses = [
  { id: 'c1', title: 'Python for Beginners', category: 'Tech', description: 'Learn Python basics.' },
  { id: 'c2', title: 'Business Strategy', category: 'Business', description: 'Core business frameworks.' },
  { id: 'c3', title: 'Figma UI Design', category: 'Design', description: 'Master Figma for UI.' },
  { id: 'c4', title: 'Cybersecurity Fundamentals', category: 'Tech', description: 'Network security basics.' },
];

const jobs = [
  { id: 'j1', title: 'Frontend Developer', company: 'TechCorp', location: 'Remote', category: 'Tech' },
  { id: 'j2', title: 'UX Designer', company: 'Studio', location: 'NY', category: 'Design' },
];

describe('applySearch', () => {
  it('returns full array when query is empty', () => {
    expect(applySearch('', courses)).toEqual(courses);
  });

  it('filters by title (case-insensitive)', () => {
    const result = applySearch('python', courses);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('c1');
  });

  it('filters by title with different case', () => {
    const result = applySearch('PYTHON', courses);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('c1');
  });

  it('filters by description', () => {
    const result = applySearch('network security', courses);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('c4');
  });

  it('returns empty array when no match', () => {
    expect(applySearch('zzznomatch', courses)).toHaveLength(0);
  });

  it('works on items without description field', () => {
    const result = applySearch('frontend', jobs);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('j1');
  });

  it('returns multiple matches', () => {
    const result = applySearch('basics', courses);
    // 'Python for Beginners' desc has 'basics', 'Cybersecurity' desc has 'basics'
    expect(result.length).toBeGreaterThanOrEqual(2);
  });
});

describe('applyCategoryFilter', () => {
  it('returns full array when category is "all"', () => {
    expect(applyCategoryFilter('all', courses)).toEqual(courses);
  });

  it('filters to only Tech courses', () => {
    const result = applyCategoryFilter('Tech', courses);
    expect(result).toHaveLength(2);
    result.forEach(c => expect(c.category).toBe('Tech'));
  });

  it('filters to only Design courses', () => {
    const result = applyCategoryFilter('Design', courses);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('c3');
  });

  it('returns empty array when no courses match category', () => {
    expect(applyCategoryFilter('Health', courses)).toHaveLength(0);
  });

  it('is case-sensitive for category match', () => {
    // 'tech' (lowercase) should not match 'Tech'
    expect(applyCategoryFilter('tech', courses)).toHaveLength(0);
  });
});
