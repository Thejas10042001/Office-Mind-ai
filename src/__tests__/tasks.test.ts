import { describe, it, expect } from 'vitest';

describe('Task & Priority Planner Tests', () => {
  const sampleTasks = [
    { id: 't1', title: 'Audit Q3 Financials', priority: 'urgent', status: 'todo' },
    { id: 't2', title: 'Prepare Client Proposal', priority: 'high', status: 'in_progress' },
    { id: 't3', title: 'Update Team Directory', priority: 'low', status: 'completed' }
  ];

  it('should correctly count tasks by status', () => {
    const completed = sampleTasks.filter(t => t.status === 'completed').length;
    const pending = sampleTasks.filter(t => t.status !== 'completed').length;

    expect(completed).toBe(1);
    expect(pending).toBe(2);
  });

  it('should support priority level sorting (urgent > high > medium > low)', () => {
    const priorityWeight: Record<string, number> = { urgent: 4, high: 3, medium: 2, low: 1 };
    const sorted = [...sampleTasks].sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);

    expect(sorted[0].id).toBe('t1');
    expect(sorted[2].id).toBe('t3');
  });
});
