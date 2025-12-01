import React from 'react';
import { Type, Image, MousePointer2, LayoutTemplate, SlidersHorizontal } from 'lucide-react';

interface WidgetSelectorProps {
    onSelect: (widgetType: string) => void;
}

const widgets = [
    { type: 'heading', icon: Type, label: 'Heading', color: 'from-blue-500 to-cyan-500' },
    { type: 'text-editor', icon: LayoutTemplate, label: 'Text Editor', color: 'from-purple-500 to-pink-500' },
    { type: 'image', icon: Image, label: 'Image', color: 'from-green-500 to-emerald-500' },
    { type: 'button', icon: MousePointer2, label: 'Button', color: 'from-orange-500 to-red-500' },
    { type: 'slides', icon: SlidersHorizontal, label: 'Slider', color: 'from-indigo-500 to-purple-500' },
];

export const WidgetSelector: React.FC<WidgetSelectorProps> = ({ onSelect }) => {
    return (
        <div className="grid grid-cols-2 gap-2">
            {widgets.map((widget) => (
                <button
                    key={widget.type}
                    onClick={() => onSelect(widget.type)}
                    className="group flex flex-col items-center justify-center p-3 border-2 border-slate-200 rounded-xl hover:border-transparent hover:shadow-lg transition-all duration-200 bg-white hover:scale-105 relative overflow-hidden"
                >
                    <div className={`absolute inset-0 bg-gradient-to-br ${widget.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                    <widget.icon className="w-5 h-5 mb-1.5 text-slate-600 group-hover:text-indigo-600 transition-colors relative z-10" />
                    <span className="text-xs font-medium text-slate-700 group-hover:text-indigo-700 transition-colors relative z-10">{widget.label}</span>
                </button>
            ))}
        </div>
    );
};
