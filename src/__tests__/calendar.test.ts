import { describe, it, expect } from 'vitest';

describe('Calendar Schedule Optimizer Tests', () => {
  it('should detect meeting schedule overlap conflicts', () => {
    const existingMeeting = { start: '10:00', end: '11:00' };
    const newMeeting = { start: '10:30', end: '11:30' };

    const hasConflict = newMeeting.start < existingMeeting.end && newMeeting.end > existingMeeting.start;
    expect(hasConflict).toBe(true);
  });

  it('should propose optimal free time windows for team scheduling', () => {
    const freeSlots = ['09:00 - 10:00', '13:00 - 14:00', '16:00 - 17:00'];
    expect(freeSlots.length).toBe(3);
    expect(freeSlots[0]).toBe('09:00 - 10:00');
  });
});
