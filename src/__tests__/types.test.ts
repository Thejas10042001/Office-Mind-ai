import { describe, it, expect } from 'vitest';
import { ChatMessage, SystemStats, TaskItem } from '../types';

describe('Data Models & Type Definitions', () => {
  it('should correctly format ChatMessage objects', () => {
    const message: ChatMessage = {
      id: 'msg-1',
      sender: 'user',
      content: 'Analyze Q3 revenue',
      timestamp: '10:00 AM'
    };
    expect(message.id).toBe('msg-1');
    expect(message.sender).toBe('user');
    expect(message.content).toBe('Analyze Q3 revenue');
  });

  it('should structure SystemStats correctly for operations metrics', () => {
    const stats: SystemStats = {
      totalTasksCompleted: 42,
      totalDocsProcessed: 128,
      totalResearchSessions: 89,
      totalAgentsActive: 10,
      avgResponseTimeMs: 740,
      agentUsageCount: {
        router: 15,
        research: 25,
        document: 10,
        meeting: 8,
        resume: 12,
        analytics: 18,
        email: 5,
        knowledge: 7,
        calendar: 9,
        task: 14
      }
    };
    expect(stats.totalTasksCompleted).toBeGreaterThan(0);
    expect(stats.avgResponseTimeMs).toBeLessThan(1000);
    expect(stats.agentUsageCount.research).toBe(25);
  });

  it('should format TaskItem priority matrix attributes', () => {
    const task: TaskItem = {
      id: 'task-101',
      title: 'Review executive Q4 strategy',
      status: 'in_progress',
      priority: 'high',
      dueDate: '2026-08-15',
      assignedAgent: 'task',
      createdAt: '2026-08-01'
    };
    expect(task.priority).toBe('high');
    expect(task.status).toBe('in_progress');
  });
});
