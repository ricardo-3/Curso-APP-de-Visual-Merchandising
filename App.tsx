import React, { useState } from 'react';
import { PillarSelection } from './components/PillarSelection';
import { LessonSelection } from './components/LessonSelection';
import { CourseView } from './components/CourseView';
import { Pillar, LessonVariation } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPillar, setSelectedPillar] = useState<Pillar | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<LessonVariation | null>(null);

  const handlePillarSelect = (pillar: Pillar) => {
    setSelectedPillar(pillar);
    setStep(2);
    window.scrollTo(0, 0);
  };

  const handleLessonSelect = (lesson: LessonVariation) => {
    setSelectedLesson(lesson);
    setStep(3);
    window.scrollTo(0, 0);
  };

  const goBackToPillars = () => {
    setSelectedPillar(null);
    setStep(1);
    window.scrollTo(0, 0);
  };

  const goBackToLessons = () => {
    setSelectedLesson(null);
    setStep(2);
    window.scrollTo(0, 0);
  };

  return (
    <div className="font-sans">
      {step === 1 && (
        <PillarSelection onSelect={handlePillarSelect} />
      )}
      
      {step === 2 && selectedPillar && (
        <LessonSelection 
          pillar={selectedPillar} 
          onSelect={handleLessonSelect} 
          onBack={goBackToPillars} 
        />
      )}

      {step === 3 && selectedPillar && selectedLesson && (
        <CourseView 
          pillar={selectedPillar} 
          lesson={selectedLesson} 
          onBack={goBackToLessons}
          onHome={goBackToPillars}
        />
      )}
    </div>
  );
};

export default App;