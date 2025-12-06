import React from 'react';
import { PILLARS } from '../constants';
import { Pillar } from '../types';
import * as Icons from 'lucide-react';

interface PillarSelectionProps {
  onSelect: (pillar: Pillar) => void;
}

export const PillarSelection: React.FC<PillarSelectionProps> = ({ onSelect }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
          Visual Merchandising
        </h1>
        <p className="text-xl text-purple-600 font-semibold mb-2">
          Programa Educativo © Rafael Ricardo Romero
        </p>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Selecciona uno de los 10 pilares fundamentales para comenzar tu formación profesional.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PILLARS.map((pillar) => {
          // Dynamically resolve icon component
          const IconComponent = (Icons as any)[pillar.iconName] || Icons.BookOpen;

          return (
            <button
              key={pillar.id}
              onClick={() => onSelect(pillar)}
              className="group relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 text-left hover:-translate-y-1"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-500 to-pink-500 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-100 transition-colors">
                <IconComponent className="w-7 h-7 text-purple-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors">
                {pillar.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {pillar.description}
              </p>

              <div className="mt-6 flex items-center text-sm font-semibold text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                Seleccionar Pilar <Icons.ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </button>
          );
        })}
      </div>
      
      <footer className="mt-20 text-center text-gray-400 text-sm">
        <p>Material educativo original de © Rafael Ricardo Romero. Prohibida su comercialización.</p>
      </footer>
    </div>
  );
};