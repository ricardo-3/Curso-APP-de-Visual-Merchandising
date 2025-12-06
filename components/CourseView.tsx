import React, { useEffect, useState, useRef } from 'react';
import { Pillar, LessonVariation, CourseContent, GenerationState } from '../types';
import { generateCourseContent } from '../services/geminiService';
import { 
  ArrowLeft, BookOpen, CheckCircle, ChevronRight, HelpCircle, 
  Lightbulb, PlayCircle, Award, AlertCircle, Menu, Layout, GraduationCap
} from 'lucide-react';

interface CourseViewProps {
  pillar: Pillar;
  lesson: LessonVariation;
  onBack: () => void;
  onHome: () => void;
}

type SectionType = 'intro' | 'practice' | 'quiz' | string; // 'module-X'

export const CourseView: React.FC<CourseViewProps> = ({ pillar, lesson, onBack, onHome }) => {
  const [content, setContent] = useState<CourseContent | null>(null);
  const [state, setState] = useState<GenerationState>({ status: 'loading' });
  
  // Navigation State
  const [currentSection, setCurrentSection] = useState<SectionType>('intro');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const data = await generateCourseContent(pillar, lesson);
        setContent(data);
        setState({ status: 'success' });
      } catch (error) {
        setState({ status: 'error', error: 'Error generando el curso.' });
      }
    };
    fetchContent();
  }, [pillar, lesson]);

  // Scroll to top when section changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSection]);

  if (state.status === 'loading') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 font-sans">
        <div className="relative">
            <div className="w-20 h-20 border-4 border-purple-200 border-t-purple-700 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <Layout className="w-8 h-8 text-purple-700 opacity-50" />
            </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-2">Construyendo tu Curso</h2>
        <p className="text-gray-500">Estructurando módulos de "{lesson.title}"...</p>
        <p className="text-xs text-purple-600 mt-4 font-semibold uppercase tracking-wide">© Rafael Ricardo Romero</p>
      </div>
    );
  }

  if (state.status === 'error' || !content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-4">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Error de Generación</h3>
            <p className="text-gray-600 mb-6">{state.error || "No se pudo cargar el contenido."}</p>
            <button onClick={onBack} className="w-full bg-gray-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-black transition-colors">
                Volver a intentar
            </button>
        </div>
      </div>
    );
  }

  // Helper to get module index from section ID
  const getModuleIndex = (id: string) => {
    if (id.startsWith('module-')) {
        return parseInt(id.split('-')[1]);
    }
    return -1;
  };

  const handleNext = () => {
    if (currentSection === 'intro') {
        setCurrentSection('module-0');
    } else if (currentSection.startsWith('module-')) {
        const idx = getModuleIndex(currentSection);
        if (idx < content.modules.length - 1) {
            setCurrentSection(`module-${idx + 1}`);
        } else {
            setCurrentSection('practice');
        }
    } else if (currentSection === 'practice') {
        setCurrentSection('quiz');
    }
  };

  const handlePrev = () => {
      if (currentSection === 'practice') {
          setCurrentSection(`module-${content.modules.length - 1}`);
      } else if (currentSection.startsWith('module-')) {
          const idx = getModuleIndex(currentSection);
          if (idx > 0) {
              setCurrentSection(`module-${idx - 1}`);
          } else {
              setCurrentSection('intro');
          }
      } else if (currentSection === 'quiz') {
          setCurrentSection('practice');
      }
  };

  const calculateScore = () => {
    let score = 0;
    content.quiz.forEach((q, idx) => {
        if (quizAnswers[idx] === q.correctAnswer) score++;
    });
    return score;
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans text-gray-900">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 h-16 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
                onClick={onBack}
                className="flex items-center text-gray-600 hover:text-purple-700 transition-colors py-2"
                aria-label="Volver a variaciones"
            >
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-2 group-hover:bg-purple-100 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                </div>
                <span className="font-semibold text-sm hidden sm:inline">Volver a Variaciones</span>
            </button>
            <div className="h-6 w-px bg-gray-200 hidden md:block"></div>
            <div className="hidden md:block">
                <h1 className="text-sm font-bold text-gray-900">Visual Merchandising</h1>
                <p className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">© Rafael Ricardo Romero</p>
            </div>
          </div>

          <button 
            className="md:hidden p-2 text-gray-600"
            onClick={() => setSidebarOpen(!isSidebarOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="flex-grow flex max-w-screen-2xl mx-auto w-full">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className={`
            fixed inset-y-0 left-0 z-30 w-72 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-[calc(100vh-64px)] overflow-y-auto
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
            <div className="p-6">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Estructura del Curso</h2>
                <nav className="space-y-1">
                    <button
                        onClick={() => { setCurrentSection('intro'); setSidebarOpen(false); }}
                        className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                            currentSection === 'intro' ? 'bg-purple-50 text-purple-700' : 'text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                        <BookOpen className="w-4 h-4 mr-3" />
                        Introducción
                    </button>

                    <div className="pt-4 pb-2">
                        <p className="px-3 text-xs font-semibold text-gray-400 uppercase">Módulos</p>
                    </div>
                    {content.modules.map((m, idx) => (
                        <button
                            key={idx}
                            onClick={() => { setCurrentSection(`module-${idx}`); setSidebarOpen(false); }}
                            className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                                currentSection === `module-${idx}` ? 'bg-purple-50 text-purple-700' : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs mr-3 ${
                                currentSection === `module-${idx}` ? 'bg-purple-200 text-purple-800' : 'bg-gray-100 text-gray-500'
                            }`}>
                                {idx + 1}
                            </span>
                            <span className="truncate text-left">{m.title}</span>
                        </button>
                    ))}

                    <div className="pt-4 pb-2">
                        <p className="px-3 text-xs font-semibold text-gray-400 uppercase">Evaluación</p>
                    </div>
                    <button
                        onClick={() => { setCurrentSection('practice'); setSidebarOpen(false); }}
                        className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                            currentSection === 'practice' ? 'bg-yellow-50 text-yellow-700' : 'text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                        <Lightbulb className="w-4 h-4 mr-3" />
                        Ejercicio Práctico
                    </button>
                    <button
                        onClick={() => { setCurrentSection('quiz'); setSidebarOpen(false); }}
                        className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                            currentSection === 'quiz' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                        <Award className="w-4 h-4 mr-3" />
                        Test de Conocimiento
                    </button>
                </nav>
            </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto bg-gray-100 p-4 md:p-8" ref={contentRef}>
            <div className="max-w-4xl mx-auto">
                
                {/* INTRO VIEW */}
                {currentSection === 'intro' && (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 md:p-12 text-center animate-fade-in">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-100 rounded-full mb-8 text-purple-600">
                            <GraduationCap className="w-10 h-10" />
                        </div>
                        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                            {content.title}
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto">
                            {content.introduction}
                        </p>
                        
                        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 mb-10 text-left">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">
                                Objetivos de Aprendizaje
                            </h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                {content.objectives.map((obj, i) => (
                                    <div key={i} className="flex items-start">
                                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{obj}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button 
                            onClick={handleNext}
                            className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            Comenzar Curso
                        </button>
                    </div>
                )}

                {/* MODULE VIEW */}
                {currentSection.startsWith('module-') && (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden animate-fade-in">
                        {(() => {
                            const idx = getModuleIndex(currentSection);
                            const module = content.modules[idx];
                            return (
                                <>
                                    <div className="bg-gradient-to-r from-purple-700 to-indigo-800 text-white p-8 md:p-10 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-10 -translate-y-10">
                                            <Layout className="w-64 h-64" />
                                        </div>
                                        <div className="relative z-10">
                                            <div className="flex items-center space-x-2 text-purple-200 text-sm font-bold uppercase tracking-wider mb-2">
                                                <span>Módulo {idx + 1}</span>
                                                <span className="w-1 h-1 bg-purple-400 rounded-full"></span>
                                                <span>{content.modules.length} Módulos</span>
                                            </div>
                                            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                                                {module.title}
                                            </h2>
                                        </div>
                                    </div>

                                    <div className="p-8 md:p-10">
                                        {/* Visual Reference Card */}
                                        <div className="mb-10 bg-gray-100 rounded-2xl overflow-hidden shadow-inner relative group aspect-video">
                                            <img 
                                                src={`https://picsum.photos/seed/${lesson.id}${idx}/800/450`} 
                                                alt="Referencia de VM" 
                                                className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:opacity-100 transition-all duration-700"
                                            />
                                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-900/90 via-gray-900/60 to-transparent p-6 pt-20">
                                                <div className="flex items-start text-white/90">
                                                    <BookOpen className="w-5 h-5 mr-3 mt-1 text-purple-300 flex-shrink-0" />
                                                    <div>
                                                        <p className="text-xs font-bold text-purple-300 uppercase mb-1">Análisis Visual</p>
                                                        <p className="text-sm font-medium leading-relaxed">{module.imageDescription}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="prose prose-lg prose-purple max-w-none text-gray-700 mb-10">
                                            <div dangerouslySetInnerHTML={{ __html: module.content.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 font-bold">$1</strong>') }} />
                                        </div>

                                        {/* Takeaway */}
                                        {module.keyTakeaway && (
                                            <div className="bg-purple-50 rounded-xl p-6 border-l-4 border-purple-500 flex gap-4">
                                                <Lightbulb className="w-6 h-6 text-purple-600 flex-shrink-0" />
                                                <div>
                                                    <h4 className="font-bold text-purple-900 text-sm uppercase mb-1">Tip Profesional</h4>
                                                    <p className="text-purple-800 italic text-base">{module.keyTakeaway}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                )}

                {/* PRACTICE VIEW */}
                {currentSection === 'practice' && (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 md:p-12 animate-fade-in border-t-8 border-t-yellow-400">
                        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6 text-yellow-600">
                            <PlayCircle className="w-8 h-8" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">{content.practicalExercise.title}</h2>
                        <p className="text-lg text-gray-600 mb-8">{content.practicalExercise.description}</p>

                        <div className="space-y-6 mb-10">
                            {content.practicalExercise.steps.map((step, idx) => (
                                <div key={idx} className="flex bg-gray-50 p-4 rounded-xl">
                                    <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-sm mr-4">
                                        {idx + 1}
                                    </div>
                                    <p className="text-gray-800 font-medium pt-1">{step}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* QUIZ VIEW */}
                {currentSection === 'quiz' && (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 md:p-12 animate-fade-in border-t-8 border-t-blue-500">
                        {!quizSubmitted ? (
                            <>
                                <div className="flex items-center mb-8">
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                                        <HelpCircle className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900">Evaluación Final</h2>
                                        <p className="text-gray-500">Demuestra lo aprendido en esta lección.</p>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    {content.quiz.map((q, qIdx) => (
                                        <div key={qIdx} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                                            <h4 className="font-bold text-gray-900 text-lg mb-4 flex">
                                                <span className="text-gray-400 mr-2">{qIdx + 1}.</span> 
                                                {q.question}
                                            </h4>
                                            <div className="space-y-3">
                                                {q.options.map((opt, oIdx) => (
                                                    <button
                                                        key={oIdx}
                                                        onClick={() => !quizSubmitted && setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                                                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                                                            quizAnswers[qIdx] === oIdx 
                                                            ? 'border-blue-500 bg-blue-50 text-blue-900 font-semibold shadow-sm' 
                                                            : 'border-transparent bg-white hover:border-gray-300 text-gray-600'
                                                        }`}
                                                    >
                                                        {opt}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-10 pt-6 border-t border-gray-100">
                                    <button 
                                        onClick={() => setQuizSubmitted(true)}
                                        disabled={Object.keys(quizAnswers).length !== content.quiz.length}
                                        className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-black transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                                    >
                                        Ver Resultados
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="text-center">
                                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 animate-bounce-short">
                                    <Award className="w-12 h-12" />
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">¡Felicitaciones!</h2>
                                <p className="text-gray-600 mb-8">Has completado el curso de <span className="font-bold text-purple-600">{lesson.title}</span></p>
                                
                                <div className="text-6xl font-black text-gray-900 mb-2">
                                    {calculateScore()}<span className="text-3xl text-gray-400 font-medium">/{content.quiz.length}</span>
                                </div>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-10">Puntuación Final</p>

                                <div className="bg-purple-50 p-8 rounded-2xl mb-8 text-left">
                                    <h4 className="font-bold text-purple-900 mb-4 border-b border-purple-200 pb-2">Resumen del Mentor</h4>
                                    <p className="text-purple-800 leading-relaxed">{content.summary}</p>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button onClick={onBack} className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:border-purple-500 hover:text-purple-600 transition-all">
                                        Explorar otra Lección
                                    </button>
                                    <button onClick={onHome} className="px-8 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all shadow-lg">
                                        Elegir nuevo Pilar
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* FOOTER NAVIGATION CONTROLS */}
                {!quizSubmitted && currentSection !== 'intro' && (
                    <div className="mt-8 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
                        <button
                            onClick={handlePrev}
                            className="flex items-center text-gray-500 hover:text-gray-900 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Anterior
                        </button>

                        <div className="flex gap-1">
                            {/* Simple Dots Indicator */}
                            {['intro', ...content.modules.map((_, i) => `module-${i}`), 'practice', 'quiz'].map((step, i) => (
                                <div 
                                    key={i} 
                                    className={`w-2 h-2 rounded-full transition-colors ${
                                        (currentSection === step || (currentSection.startsWith('module-') && step === currentSection)) 
                                        ? 'bg-purple-600' 
                                        : 'bg-gray-200'
                                    }`} 
                                />
                            ))}
                        </div>

                        <button
                            onClick={handleNext}
                            className="flex items-center bg-gray-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-purple-700 transition-colors shadow-md"
                        >
                            {currentSection === 'quiz' ? 'Finalizar' : 'Siguiente'}
                            <ChevronRight className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                )}
                
                <footer className="mt-12 text-center text-gray-400 text-xs pb-8">
                    <p>Contenido Educativo © Rafael Ricardo Romero | Prohibida su venta</p>
                </footer>

            </div>
        </main>
      </div>
    </div>
  );
};