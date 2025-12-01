import React, { useState } from 'react';
import { Download, RefreshCw, Palette, Type as TypeIcon } from 'lucide-react';
import { parseCSS, generateElementorSettings, ParsedSettings } from '@/utils/cssParser';

export const SettingsPanel = () => {
    const [cssInput, setCssInput] = useState('');
    const [logoUrl, setLogoUrl] = useState('');
    const [parsedSettings, setParsedSettings] = useState<ParsedSettings>({ colors: [], fonts: [] });

    const handleParse = () => {
        const settings = parseCSS(cssInput);
        setParsedSettings(settings);
    };

    const handleDownload = () => {
        const json = generateElementorSettings(parsedSettings, logoUrl);
        const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'elementor-site-settings.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-200 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Palette className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">Site Settings Generator</h2>
                        <p className="text-slate-500 text-sm">Parse CSS variables and generate Elementor settings</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                    {/* Left Column - Input */}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                                <TypeIcon className="w-4 h-4 text-indigo-600" />
                                CSS Variables
                            </label>
                            <textarea
                                value={cssInput}
                                onChange={(e) => setCssInput(e.target.value)}
                                placeholder=":root {
  --color-primary: #6366f1;
  --color-secondary: #8b5cf6;
  --font-heading: 'Inter', sans-serif;
}"
                                className="w-full h-72 p-4 text-sm font-mono border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-slate-50 resize-none"
                            />
                        </div>
                        <button
                            onClick={handleParse}
                            className="flex items-center justify-center w-full gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-slate-700 to-slate-900 rounded-xl hover:from-slate-800 hover:to-black transition-all shadow-lg hover:shadow-xl"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Parse CSS Variables
                        </button>
                    </div>

                    {/* Right Column - Output */}
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Logo URL</label>
                            <input
                                type="text"
                                value={logoUrl}
                                onChange={(e) => setLogoUrl(e.target.value)}
                                placeholder="https://example.com/logo.png"
                                className="w-full p-3 text-sm border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-slate-50"
                            />
                        </div>

                        {parsedSettings.colors.length > 0 && (
                            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-xl border border-indigo-200">
                                <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                    <Palette className="w-4 h-4 text-indigo-600" />
                                    Detected Colors
                                </h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {parsedSettings.colors.map((c, i) => (
                                        <div key={i} className="flex items-center gap-2 p-3 bg-white rounded-lg shadow-sm border border-indigo-100 hover:shadow-md transition-shadow">
                                            <div className="w-8 h-8 rounded-lg border-2 border-white shadow-md" style={{ backgroundColor: c.color }} />
                                            <div className="overflow-hidden flex-1">
                                                <p className="text-xs font-semibold truncate text-slate-700">{c.title}</p>
                                                <p className="text-xs text-slate-500 truncate font-mono">{c.color}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {parsedSettings.fonts.length > 0 && (
                            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
                                <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                    <TypeIcon className="w-4 h-4 text-purple-600" />
                                    Detected Fonts
                                </h3>
                                <div className="space-y-2">
                                    {parsedSettings.fonts.map((f, i) => (
                                        <div key={i} className="p-3 bg-white rounded-lg shadow-sm border border-purple-100 hover:shadow-md transition-shadow">
                                            <p className="text-xs font-semibold text-slate-700">{f.title}</p>
                                            <p className="text-xs text-slate-500 font-mono">{f.family}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <button
                            onClick={handleDownload}
                            disabled={parsedSettings.colors.length === 0 && parsedSettings.fonts.length === 0}
                            className="flex items-center justify-center w-full gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl hover:from-indigo-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300"
                        >
                            <Download className="w-4 h-4" />
                            Download Elementor Settings
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
