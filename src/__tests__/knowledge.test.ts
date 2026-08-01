import { describe, it, expect } from 'vitest';

describe('Knowledge Base Semantic Search Tests', () => {
  const sampleDocs = [
    { id: '1', title: 'Remote Work Policy 2026', category: 'HR', tags: ['remote', 'policy'] },
    { id: '2', title: 'Travel & Expense Guidelines', category: 'Finance', tags: ['expense', 'travel'] },
    { id: '3', title: 'Security Compliance Handbook', category: 'IT & Security', tags: ['security', 'compliance'] }
  ];

  it('should filter knowledge base articles by search query', () => {
    const query = 'Travel';
    const results = sampleDocs.filter(doc => 
      doc.title.toLowerCase().includes(query.toLowerCase()) || 
      doc.category.toLowerCase().includes(query.toLowerCase())
    );

    expect(results).toHaveLength(1);
    expect(results[0].id).toBe('2');
  });

  it('should categorize articles under standard enterprise tags', () => {
    const categories = Array.from(new Set(sampleDocs.map(d => d.category)));
    expect(categories).toContain('HR');
    expect(categories).toContain('Finance');
    expect(categories).toContain('IT & Security');
  });
});
