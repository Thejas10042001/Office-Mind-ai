import { describe, it, expect } from 'vitest';
import { SYSTEM_AGENTS } from '../data/agents';

describe('SYSTEM_AGENTS Configuration', () => {
  it('should contain exactly 10 specialized intelligent agents', () => {
    expect(SYSTEM_AGENTS).toHaveLength(10);
  });

  it('should include the Router Agent as the primary classifier', () => {
    const routerAgent = SYSTEM_AGENTS.find(ag => ag.id === 'router');
    expect(routerAgent).toBeDefined();
    expect(routerAgent?.name).toBe('Router Agent');
    expect(routerAgent?.active).toBe(true);
  });

  it('should ensure all agents have valid non-empty attributes', () => {
    SYSTEM_AGENTS.forEach(agent => {
      expect(agent.id).toBeTruthy();
      expect(agent.name).toBeTruthy();
      expect(agent.role).toBeTruthy();
      expect(agent.description).toBeTruthy();
      expect(agent.systemPrompt).toBeTruthy();
      expect(agent.capabilities.length).toBeGreaterThan(0);
    });
  });

  it('should have unique IDs across all system agents', () => {
    const ids = SYSTEM_AGENTS.map(ag => ag.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should contain expected key domain agents', () => {
    const agentIds = SYSTEM_AGENTS.map(a => a.id);
    expect(agentIds).toContain('research');
    expect(agentIds).toContain('document');
    expect(agentIds).toContain('meeting');
    expect(agentIds).toContain('resume');
    expect(agentIds).toContain('analytics');
    expect(agentIds).toContain('email');
    expect(agentIds).toContain('knowledge');
    expect(agentIds).toContain('calendar');
    expect(agentIds).toContain('task');
  });
});
