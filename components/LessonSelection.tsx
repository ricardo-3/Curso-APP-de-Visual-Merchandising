import React, { useEffect, useState } from 'react';
import { Pillar, LessonVariation, GenerationState } from '../types';
import { generateLessonVariations } from '../services/geminiService';
import { ArrowLeft, Loader2, Sparkles } from 'lucide-react';

interface LessonSelectionProps {
  pillar: Pillar;
  onSelect: (lesson: LessonVariation) => void;
  onBack: () => void;
}

export const LessonSelection: React.FC<LessonSelectionProps> = ({ pillar, onSelect, onBack }) => {
  const [variations, setVariations] = useState<LessonVariation[]>([]);
  const [state, setState] = useState<GenerationState>({ status: 'loading' });

  useEffect(() => {
    const fetchVariations = async () => {
      try {
        const data = await generateLessonVariations(pillar);
        setVariations(data);
        setState({ status: 'success' });
      } catch (error) {
        setState({ status: 'error', error: 'Error al cargar las variaciones.' });
      }
    };
    fetchVariations();
  }, [pillar]);

  if (state.status === 'loading') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Loader2 className="w-12 h-12 text-purple-600 animate-spin mb-4" />
        <p className="text-xl font-medium text-gray-700">Analizando material de Rafael Ricardo Romero...</p>
        <p className="text-gray-500 mt-2">Generando variaciones de lección para {pillar.title}</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-500 hover:text-purple-600 transition-colors mb-8 font-medium"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Volver a Pilares
      </button>

      <div className="mb-12">
        <span className="text-purple-600 font-bold tracking-wider uppercase text-sm mb-2 block">Pilar Seleccionado</span>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">{pillar.title}</h2>
        <p className="text-xl text-gray-600">{pillar.description}</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
          <Sparkles className="w-5 h-5 text-yellow-500 mr-2" />
          Selecciona una lección para comenzar:
        </h3>
        
        {variations.map((lesson, index) => (
          <div 
            key={lesson.id}
            onClick={() => onSelect(lesson)}
            className="group bg-white border border-gray-200 p-6 rounded-xl hover:border-purple-500 hover:shadow-md cursor-pointer transition-all duration-200 flex items-start"
          >
            <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-bold mr-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              {index + 1}
            </div>
            <div className="flex-grow">
              <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-700">
                {lesson.title}
              </h4>
              <p className="text-gray-600">
                {lesson.description}
              </p>
            </div>
            <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold">
                Iniciar
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-400 text-sm">
        Contenido basado en el material original de © Rafael Ricardo Romero
      </div>
    </div>
  );
};