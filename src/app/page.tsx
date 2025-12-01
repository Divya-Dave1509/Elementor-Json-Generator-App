'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Settings, Layout, Sparkles } from 'lucide-react';
import { WidgetSelector } from '@/components/Builder/WidgetSelector';
import { CodeOutput } from '@/components/Builder/CodeOutput';
import { SettingsPanel } from '@/components/SiteSettings/SettingsPanel';
import { generateElementorJSON, createSectionWithStructure, createWidget } from '@/utils/generator';
import { ElementorElement, ElementorSection, ElementorColumn } from '@/types/elementor';

export default function Home() {
  const [elements, setElements] = useState<ElementorElement[]>([]);
  const [jsonOutput, setJsonOutput] = useState('');
  const [activeTab, setActiveTab] = useState<'builder' | 'settings'>('builder');

  useEffect(() => {
    const json = generateElementorJSON(elements);
    setJsonOutput(JSON.stringify(json, null, 2));
  }, [elements]);

  const addSection = (structure: number[]) => {
    const newSection = createSectionWithStructure(structure);
    setElements([...elements, newSection]);
  };

  const addWidget = (sectionId: string, columnId: string, widgetType: string) => {
    setElements(elements.map(el => {
      if (el.id === sectionId && el.elType === 'section') {
        const section = el as ElementorSection;
        return {
          ...section,
          elements: section.elements.map(col => {
            if (col.id === columnId) {
              return {
                ...col,
                elements: [...col.elements, createWidget(widgetType)]
              };
            }
            return col;
          })
        };
      }
      return el;
    }));
  };

  const removeSection = (sectionId: string) => {
    setElements(elements.filter(el => el.id !== sectionId));
  };

  return (
    <main className="flex min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Sidebar */}
      <div className="w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 flex flex-col shadow-xl">
        <div className="p-6 border-b border-slate-200/60 bg-gradient-to-r from-indigo-600 to-purple-600">
          <div className="flex items-center gap-2 text-white">
            <Sparkles className="w-6 h-6" />
            <h1 className="font-bold text-xl">Elementor Builder</h1>
          </div>
          <p className="text-indigo-100 text-xs mt-1">Visual JSON Generator</p>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h2 className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Plus className="w-3 h-3" />
              Add Section
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => addSection([100])}
                className="group p-3 border-2 border-slate-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-200 text-xs font-medium text-slate-700 hover:text-indigo-700 hover:shadow-md hover:scale-105"
              >
                <div className="w-full h-8 bg-slate-200 group-hover:bg-indigo-200 rounded mb-2 transition-colors"></div>
                1 Column
              </button>
              <button
                onClick={() => addSection([50, 50])}
                className="group p-3 border-2 border-slate-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-200 text-xs font-medium text-slate-700 hover:text-indigo-700 hover:shadow-md hover:scale-105"
              >
                <div className="flex gap-1 mb-2">
                  <div className="flex-1 h-8 bg-slate-200 group-hover:bg-indigo-200 rounded transition-colors"></div>
                  <div className="flex-1 h-8 bg-slate-200 group-hover:bg-indigo-200 rounded transition-colors"></div>
                </div>
                2 Columns
              </button>
              <button
                onClick={() => addSection([33, 33, 33])}
                className="group p-3 border-2 border-slate-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-200 text-xs font-medium text-slate-700 hover:text-indigo-700 hover:shadow-md hover:scale-105"
              >
                <div className="flex gap-1 mb-2">
                  <div className="flex-1 h-8 bg-slate-200 group-hover:bg-indigo-200 rounded transition-colors"></div>
                  <div className="flex-1 h-8 bg-slate-200 group-hover:bg-indigo-200 rounded transition-colors"></div>
                  <div className="flex-1 h-8 bg-slate-200 group-hover:bg-indigo-200 rounded transition-colors"></div>
                </div>
                3 Columns
              </button>
              <button
                onClick={() => addSection([25, 25, 25, 25])}
                className="group p-3 border-2 border-slate-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-200 text-xs font-medium text-slate-700 hover:text-indigo-700 hover:shadow-md hover:scale-105"
              >
                <div className="flex gap-1 mb-2">
                  <div className="flex-1 h-8 bg-slate-200 group-hover:bg-indigo-200 rounded transition-colors"></div>
                  <div className="flex-1 h-8 bg-slate-200 group-hover:bg-indigo-200 rounded transition-colors"></div>
                  <div className="flex-1 h-8 bg-slate-200 group-hover:bg-indigo-200 rounded transition-colors"></div>
                  <div className="flex-1 h-8 bg-slate-200 group-hover:bg-indigo-200 rounded transition-colors"></div>
                </div>
                4 Columns
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 flex items-center px-6 justify-between shadow-sm">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('builder')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === 'builder'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-200'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
            >
              <Layout className="w-4 h-4" />
              Builder
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === 'settings'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-200'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
            >
              <Settings className="w-4 h-4" />
              Site Settings
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 overflow-y-auto">
          {activeTab === 'builder' ? (
            <div className="max-w-5xl mx-auto space-y-6">
              {elements.length === 0 ? (
                <div className="text-center py-20 bg-white/60 backdrop-blur-sm rounded-2xl border-2 border-dashed border-slate-300 shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Layout className="w-8 h-8 text-indigo-600" />
                  </div>
                  <p className="text-slate-600 font-medium">No sections added yet</p>
                  <p className="text-slate-400 text-sm mt-1">Add a section from the sidebar to start building</p>
                </div>
              ) : (
                elements.map((section) => (
                  <div key={section.id} className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-xl overflow-hidden relative group hover:shadow-2xl transition-all duration-300">
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <button
                        onClick={() => removeSection(section.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors shadow-lg bg-white"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex divide-x divide-slate-200 min-h-[200px]">
                      {(section as ElementorSection).elements.map((column) => (
                        <div key={column.id} className="flex-1 p-6 flex flex-col gap-3" style={{ width: `${column.settings._column_size}%` }}>
                          {column.elements.map((widget) => (
                            <div key={widget.id} className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl text-sm text-indigo-700 font-medium flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                              {(widget as any).widgetType}
                            </div>
                          ))}
                          <div className="mt-auto pt-4 border-t border-dashed border-slate-300">
                            <p className="text-xs text-center text-slate-400 mb-3 font-medium">Add Widget</p>
                            <WidgetSelector onSelect={(type) => addWidget(section.id, column.id, type)} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <SettingsPanel />
          )}
        </div>
      </div>

      {/* JSON Output Panel */}
      <div className="w-[420px] bg-white/80 backdrop-blur-xl border-l border-slate-200/60 flex flex-col shadow-xl">
        <div className="p-6 border-b border-slate-200/60 bg-gradient-to-r from-slate-800 to-slate-900">
          <h2 className="font-bold text-sm text-white">Generated JSON</h2>
          <p className="text-slate-400 text-xs mt-1">Copy or download your layout</p>
        </div>
        <div className="flex-1 overflow-hidden p-4">
          <CodeOutput json={jsonOutput} />
        </div>
      </div>
    </main>
  );
}
