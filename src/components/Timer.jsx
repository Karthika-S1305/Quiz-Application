import React, { useEffect } from 'react';
import { useQuiz } from '../context/QuizContext';

const Timer = ({ onTimeUp }) => {
  const { timeLeft, setTimeLeft } = useQuiz();

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp, setTimeLeft]);

  return <div className="timer">{timeLeft}s</div>;
};

export default Timer;
