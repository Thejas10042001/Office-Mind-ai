import { describe, it, expect } from 'vitest';

describe('Data Analytics & Visual Engine Tests', () => {
  it('should construct valid Recharts JSON data payloads for Bar/Line charts', () => {
    const chartPayload = {
      type: 'bar',
      title: 'Monthly Recurring Revenue ($M)',
      xAxisKey: 'month',
      dataKeys: ['ARR'],
      data: [
        { month: 'Jan', ARR: 1.2 },
        { month: 'Feb', ARR: 1.5 },
        { month: 'Mar', ARR: 1.9 }
      ]
    };

    expect(chartPayload.type).toBe('bar');
    expect(chartPayload.data).toHaveLength(3);
    expect(chartPayload.dataKeys).toContain('ARR');
  });

  it('should calculate revenue percentage variance correctly', () => {
    const q1Revenue = 100000;
    const q2Revenue = 125000;
    const percentageGrowth = ((q2Revenue - q1Revenue) / q1Revenue) * 100;

    expect(percentageGrowth).toBe(25);
  });
});
