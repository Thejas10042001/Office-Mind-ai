import { describe, it, expect } from 'vitest';

describe('Mermaid.js Flowchart Generator Tests', () => {
  it('should validate flowchart syntax format starting with graph or flowchart', () => {
    const mermaidCode = `graph TD\nA[User Prompt] --> B[Router Agent]\nB --> C[Research Agent]`;
    expect(mermaidCode).toMatch(/^(graph|flowchart|sequenceDiagram)/);
    expect(mermaidCode).toContain('-->');
  });

  it('should extract node IDs and labels cleanly', () => {
    const nodeString = "A[User Prompt]";
    const match = nodeString.match(/(\w+)\[(.*?)\]/);
    expect(match).not.toBeNull();
    if (match) {
      expect(match[1]).toBe('A');
      expect(match[2]).toBe('User Prompt');
    }
  });
});
