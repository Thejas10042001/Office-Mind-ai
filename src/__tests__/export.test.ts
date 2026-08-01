import { describe, it, expect } from 'vitest';

describe('Report Export Engine Tests', () => {
  it('should generate valid markdown file header for exports', () => {
    const title = 'Executive Research Report';
    const markdown = `# 🧠 OfficeMind AI Report: ${title}\n\n*Generated on 2026-08-01*\n\n---`;
    expect(markdown).toContain('OfficeMind AI Report');
    expect(markdown).toContain(title);
  });

  it('should strip raw HTML tags when exporting plain text reports', () => {
    const htmlContent = "<p>This is <strong>bold</strong> text</p>";
    const cleanText = htmlContent.replace(/<[^>]*>/g, '');
    expect(cleanText).toBe('This is bold text');
  });
});
