import { useState } from 'react';
import quizData from '../../data/quiz.json';

export default function QuizInteractivo() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentQuestion = quizData[currentIndex];
  const totalQuestions = quizData.length;

  const handleStart = () => setStarted(true);

  const handleSelect = (optionIndex) => {
    if (showFeedback) return;
    setSelectedOption(optionIndex);
    setShowFeedback(true);
    setAnswers([...answers, { questionId: currentQuestion.id, selected: optionIndex, correct: currentQuestion.respuestaCorrecta }]);
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setCurrentIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setShowFeedback(false);
    setFinished(false);
  };

  const score = answers.filter(a => a.selected === a.correct).length;
  const percentage = Math.round((score / totalQuestions) * 100);

  if (!started) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
        </div>
        <h2 className="text-2xl font-bold text-neutral-900 mb-3">Quiz ISO/IEC 29110</h2>
        <p className="text-neutral-600 mb-2 max-w-md mx-auto">Pon a prueba tus conocimientos sobre las 6 partes del estándar con {totalQuestions} preguntas.</p>
        <div className="flex gap-4 justify-center text-sm text-neutral-500 mb-8">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">Fácil</span>
          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">Media</span>
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">Difícil</span>
        </div>
        <button onClick={handleStart} className="bg-primary-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20">
          Comenzar Quiz
        </button>
      </div>
    );
  }

  if (finished) {
    const getGrade = () => {
      if (percentage >= 90) return { label: '¡Excelente!', color: 'text-green-700', bg: 'bg-green-50', emoji: '🏆' };
      if (percentage >= 70) return { label: '¡Muy bien!', color: 'text-blue-700', bg: 'bg-blue-50', emoji: '👏' };
      if (percentage >= 50) return { label: 'Buen intento', color: 'text-yellow-700', bg: 'bg-yellow-50', emoji: '📚' };
      return { label: 'Sigue aprendiendo', color: 'text-red-700', bg: 'bg-red-50', emoji: '💪' };
    };
    const grade = getGrade();

    // Breakdown by part
    const breakdown = {};
    answers.forEach((a, i) => {
      const q = quizData[i];
      if (!breakdown[q.parteRelacionada]) breakdown[q.parteRelacionada] = { correct: 0, total: 0 };
      breakdown[q.parteRelacionada].total++;
      if (a.selected === a.correct) breakdown[q.parteRelacionada].correct++;
    });

    return (
      <div className="text-center py-8">
        <div className={`${grade.bg} rounded-2xl p-8 mb-8 max-w-lg mx-auto`}>
          <div className="text-5xl mb-4">{grade.emoji}</div>
          <h2 className={`text-3xl font-black ${grade.color} mb-2`}>{grade.label}</h2>
          <div className="text-5xl font-black text-neutral-900 my-4">{percentage}%</div>
          <p className="text-neutral-600">{score} de {totalQuestions} preguntas correctas</p>
        </div>

        <div className="max-w-md mx-auto mb-8">
          <h3 className="font-bold text-neutral-900 mb-4 text-left">Desglose por parte</h3>
          <div className="space-y-2">
            {Object.entries(breakdown).map(([parte, data]) => (
              <div key={parte} className="flex items-center gap-3 bg-neutral-50 rounded-lg p-3">
                <span className="text-xs font-mono text-neutral-500 w-20 shrink-0">{parte}</span>
                <div className="flex-1 bg-neutral-200 rounded-full h-2.5">
                  <div className="bg-primary-500 h-2.5 rounded-full transition-all" style={{ width: `${(data.correct / data.total) * 100}%` }}></div>
                </div>
                <span className="text-sm font-semibold text-neutral-700 w-10 text-right">{data.correct}/{data.total}</span>
              </div>
            ))}
          </div>
        </div>

        <button onClick={handleRestart} className="bg-primary-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-primary-700 transition-all">
          Reintentar Quiz
        </button>
      </div>
    );
  }

  const isCorrect = selectedOption === currentQuestion.respuestaCorrecta;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-neutral-500 mb-2">
          <span>Pregunta {currentIndex + 1} de {totalQuestions}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
            currentQuestion.dificultad === 'facil' ? 'bg-green-100 text-green-700' :
            currentQuestion.dificultad === 'media' ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>{currentQuestion.dificultad}</span>
        </div>
        <div className="w-full bg-neutral-200 rounded-full h-2.5">
          <div className="bg-primary-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}></div>
        </div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <span className="text-xs font-mono text-neutral-500 mb-2 block">Parte: {currentQuestion.parteRelacionada}</span>
        <h3 className="text-xl font-bold text-neutral-900">{currentQuestion.pregunta}</h3>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {currentQuestion.opciones.map((opcion, index) => {
          let classes = 'w-full text-left p-4 rounded-xl border-2 transition-all font-medium ';
          if (!showFeedback) {
            classes += selectedOption === index
              ? 'border-primary-500 bg-primary-50 text-primary-900'
              : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700';
          } else {
            if (index === currentQuestion.respuestaCorrecta) {
              classes += 'border-green-500 bg-green-50 text-green-900';
            } else if (index === selectedOption && !isCorrect) {
              classes += 'border-red-500 bg-red-50 text-red-900';
            } else {
              classes += 'border-neutral-200 text-neutral-400 opacity-60';
            }
          }
          return (
            <button key={index} onClick={() => handleSelect(index)} className={classes} disabled={showFeedback}>
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
                  showFeedback && index === currentQuestion.respuestaCorrecta ? 'bg-green-500 text-white' :
                  showFeedback && index === selectedOption && !isCorrect ? 'bg-red-500 text-white' :
                  'bg-neutral-100 text-neutral-600'
                }`}>
                  {showFeedback && index === currentQuestion.respuestaCorrecta ? '✓' :
                   showFeedback && index === selectedOption && !isCorrect ? '✗' :
                   String.fromCharCode(65 + index)}
                </span>
                <span>{opcion}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {showFeedback && (
        <div className={`p-4 rounded-xl mb-6 ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
          <div className={`font-bold mb-1 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
            {isCorrect ? '¡Correcto!' : 'Incorrecto'}
          </div>
          <p className={`text-sm ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>{currentQuestion.explicacion}</p>
        </div>
      )}

      {/* Next button */}
      {showFeedback && (
        <button onClick={handleNext} className="w-full bg-primary-600 text-white font-semibold py-3 rounded-xl hover:bg-primary-700 transition-all">
          {currentIndex < totalQuestions - 1 ? 'Siguiente pregunta →' : 'Ver resultados'}
        </button>
      )}
    </div>
  );
}
