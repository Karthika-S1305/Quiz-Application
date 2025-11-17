import React, { createContext, useContext, useEffect, useState } from 'react';
import questionsData from '../data/Questions.json';

const QuizContext = createContext();

export const useQuiz = () => useContext(QuizContext);

export const QuizProvider = ({ children }) => {
  const [questions] = useState(questionsData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState({});
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    setTimeLeft(30);
  }, [currentIndex]);

  const selectOption = (option) => {
    if (selected[currentIndex] != null) return;

    setSelected(prev => ({ ...prev, [currentIndex]: option }));

    if (option === questions[currentIndex].answer) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    setCurrentIndex(i => Math.min(i + 1, questions.length - 1));
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setSelected({});
    setTimeLeft(30);
  };

  return (
    <QuizContext.Provider
      value={{
        questions,
        currentIndex,
        score,
        selected,
        selectOption,
        nextQuestion,
        resetQuiz,
        timeLeft,
        setTimeLeft
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};
