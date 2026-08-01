import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidRendererProps {
  chart: string;
}

export const MermaidRenderer: React.FC<MermaidRendererProps> = ({ chart }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'neutral',
      securityLevel: 'loose',
      fontFamily: 'sans-serif',
    });

    if (containerRef.current && chart) {
      const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
      try {
        mermaid.render(id, chart).then(({ svg }) => {
          if (containerRef.current) {
            containerRef.current.innerHTML = svg;
          }
        }).catch((err) => {
          console.warn('Mermaid render error:', err);
          if (containerRef.current) {
            containerRef.current.innerHTML = `<pre class="text-xs text-slate-500 font-mono p-2 bg-slate-100 dark:bg-slate-800 rounded">${chart}</pre>`;
          }
        });
      } catch (err) {
        if (containerRef.current) {
          containerRef.current.innerHTML = `<pre class="text-xs text-slate-500 font-mono p-2 bg-slate-100 dark:bg-slate-800 rounded">${chart}</pre>`;
        }
      }
    }
  }, [chart]);

  return (
    <div className="my-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto flex justify-center">
      <div ref={containerRef} className="mermaid-container w-full max-w-full flex justify-center" />
    </div>
  );
};
