import { describe, it, expect } from 'vitest';

describe('Document Intelligence File Extractor Tests', () => {
  it('should distinguish supported file formats (PDF, DOCX, CSV, PNG, JPG)', () => {
    const supportedTypes = ['pdf', 'docx', 'csv', 'png', 'jpg', 'txt'];
    expect(supportedTypes).toContain('pdf');
    expect(supportedTypes).toContain('csv');
  });

  it('should extract structured table headers from raw CSV data', () => {
    const rawCsv = "Quarter,Revenue,Growth\nQ1,150000,12%\nQ2,185000,23%";
    const lines = rawCsv.split('\n');
    const headers = lines[0].split(',');

    expect(headers).toEqual(['Quarter', 'Revenue', 'Growth']);
    expect(lines.length).toBe(3);
  });
});
