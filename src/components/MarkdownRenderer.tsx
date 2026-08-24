import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { Play, Code, Copy, Check } from 'lucide-react';
import { cleanMarkdown } from '../utils/textFormatting';

interface MarkdownRendererProps {
  children: string | null | undefined;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Find all display math blocks rendered by KaTeX
    const katexDisplayElements = containerRef.current.querySelectorAll('.katex-display');
    
    katexDisplayElements.forEach((el) => {
      // Avoid duplicate buttons
      if (el.querySelector('.katex-copy-btn')) return;

      const annotation = el.querySelector('annotation[encoding="application/x-tex"]');
      const rawLatex = annotation ? annotation.textContent || '' : '';

      if (!rawLatex) return;

      const btn = document.createElement('button');
      btn.className = 'katex-copy-btn';
      btn.title = 'Sao chép mã LaTeX / Copy TeX';
      btn.innerHTML = `
        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
        </svg>
        <span>TeX</span>
      `;

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(rawLatex);
        btn.innerHTML = `
          <svg class="w-3 h-3 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span class="text-emerald-700">Đã chép</span>
        `;
        setTimeout(() => {
          btn.innerHTML = `
            <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
            </svg>
            <span>TeX</span>
          `;
        }, 2000);
      });

      el.appendChild(btn);
    });
  }, [children]);

  return (
    <div ref={containerRef} className="prose max-w-none math-rendered">
      <ReactMarkdown 
        remarkPlugins={[
          [remarkMath, { singleDollarTextMath: true }],
          remarkGfm
        ]} 
        rehypePlugins={[
          [rehypeKatex, { throwOnError: false, strict: false, output: 'htmlAndMathml' }]
        ]}
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            const language = match ? match[1] : '';
            const codeString = String(children).replace(/\n$/, '');
            
            if (!inline && language) {
              return <CodeBlock code={codeString} language={language} />;
            }
            
            return (
              <code className={`${className || ''} bg-[#F3EFEA] text-[#C15F3D] px-1.5 py-0.5 rounded text-xs sm:text-sm font-mono`} {...props}>
                {children}
              </code>
            );
          },
          table({ children, ...props }: any) {
            return (
              <div className="overflow-x-auto my-4 rounded-xl border border-[#EAE6DF] shadow-xs">
                <table className="min-w-full divide-y divide-[#EAE6DF] text-xs sm:text-sm" {...props}>
                  {children}
                </table>
              </div>
            );
          },
          th({ children, ...props }: any) {
            return (
              <th className="px-3.5 py-2.5 bg-[#F4EFEB] text-[#1F1E1D] font-semibold text-left border-b border-[#E5DFD5]" {...props}>
                {children}
              </th>
            );
          },
          td({ children, ...props }: any) {
            return (
              <td className="px-3.5 py-2 text-[#3D3A37] border-b border-[#EAE6DF] leading-relaxed" {...props}>
                {children}
              </td>
            );
          }
        }}
      >
        {cleanMarkdown(children)}
      </ReactMarkdown>
    </div>
  );
};


const CodeBlock = ({ code, language }: { code: string, language: string }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'code' | 'preview'>(language === 'html' || language === 'svg' ? 'preview' : 'code');
  const isPreviewable = language === 'html' || language === 'svg';

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-[#1E1E1E]">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#2D2D2D] border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-medium text-slate-300 px-2 py-0.5 rounded bg-slate-800">
            {language}
          </span>
          {isPreviewable && (
            <div className="flex items-center bg-slate-800 rounded-md p-0.5 ml-2">
              <button 
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${activeTab === 'code' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <Code className="w-3 h-3" />
                Code
              </button>
              <button 
                onClick={() => setActiveTab('preview')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${activeTab === 'preview' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <Play className="w-3 h-3" />
                Preview Artifact
              </button>
            </div>
          )}
        </div>
        <button 
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span className="text-[10px] uppercase font-bold">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="relative">
        {activeTab === 'code' ? (
          <div className="p-4 overflow-x-auto text-sm font-mono text-slate-50 leading-relaxed bg-[#1E1E1E]">
            <pre className="!m-0 whitespace-pre-wrap word-break-all"><code>{code}</code></pre>
          </div>
        ) : (
          <div className="bg-white min-h-[300px] w-full p-0">
            <iframe 
              srcDoc={code} 
              title="Artifact Preview"
              className="w-full min-h-[350px] border-none"
              sandbox="allow-scripts allow-popups allow-forms allow-same-origin"
            />
          </div>
        )}
      </div>
    </div>
  );
};
