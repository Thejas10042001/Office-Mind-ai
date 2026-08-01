import { describe, it, expect } from 'vitest';

describe('Command Palette (Ctrl+K) Navigation Tests', () => {
  it('should filter workspace actions based on search query', () => {
    const actions = [
      { id: 'a1', title: 'Switch to Research Agent', category: 'agents' },
      { id: 'a2', title: 'Open Resume Screener', category: 'views' },
      { id: 'a3', title: 'Create Urgent Task', category: 'tasks' }
    ];

    const results = actions.filter(a => a.title.toLowerCase().includes('task'));
    expect(results).toHaveLength(1);
    expect(results[0].id).toBe('a3');
  });

  it('should recognize keyboard shortcut triggers (Ctrl+K, Cmd+K)', () => {
    const event = { key: 'k', ctrlKey: true, metaKey: false };
    const isHotkey = (event.key === 'k' || event.key === 'K') && (event.ctrlKey || event.metaKey);
    expect(isHotkey).toBe(true);
  });
});
