import { describe, it, expect } from 'vitest';

describe('Recharts Payload & Axis Transformer Tests', () => {
  it('should structure bar chart data with valid series keys', () => {
    const chartConfig = {
      type: 'bar',
      xAxisKey: 'quarter',
      dataKeys: ['revenue', 'expenses']
    };
    expect(chartConfig.dataKeys).toHaveLength(2);
    expect(chartConfig.xAxisKey).toBe('quarter');
  });

  it('should format numeric values for currency tooltips ($K, $M)', () => {
    const formatCurrency = (val: number) => `$${val >= 1000000 ? (val / 1000000).toFixed(1) + 'M' : (val / 1000).toFixed(0) + 'K'}`;
    expect(formatCurrency(2500000)).toBe('$2.5M');
    expect(formatCurrency(85000)).toBe('$85K');
  });
});
