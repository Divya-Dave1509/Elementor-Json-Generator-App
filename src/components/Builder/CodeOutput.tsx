import React from 'react';
import { Copy, Download, Check } from 'lucide-react';

interface CodeOutputProps {
    json: string;
}

export const CodeOutput: React.FC<CodeOutputProps> = ({ json }) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(json);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'elementor-layout.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex flex-col h-full rounded-xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 shadow-2xl border border-slate-700">
            <div className="flex items-center justify-between p-3 bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
                <span className="font-medium text-xs text-slate-300 uppercase tracking-wider">Output</span>
                <div className="flex gap-2">
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-700/50 border border-slate-600 rounded-lg hover:bg-slate-600/50 transition-all duration-200 hover:shadow-lg"
                    >
                        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {copied ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                        onClick={handleDownload}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40"
                    >
                        <Download className="w-3 h-3" />
                        Download
                    </button>
                </div>
            </div>
            <pre className="flex-1 p-4 overflow-auto text-xs font-mono text-emerald-400 whitespace-pre-wrap scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
                {json}
            </pre>
        </div>
    );
};
