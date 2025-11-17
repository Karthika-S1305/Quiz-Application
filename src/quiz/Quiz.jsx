import React, { Suspense, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import Timer from '../components/Timer';
import './Quiz.css'

const QuestionItem = React.lazy(() => import('../lazy/QuestionItem'));

const Quiz = () => {
  const { questions, currentIndex, nextQuestion, selected } = useQuiz();
  const navigate = useNavigate();

  const onTimeUp = useCallback(() => {
    if (currentIndex === questions.length - 1) {
      navigate('/result');
    } else {
      nextQuestion();
    }
  }, [currentIndex, questions.length, navigate, nextQuestion]);

  const nextManual = () => {
    if (currentIndex === questions.length - 1) {
      navigate('/result');
    } else {
      nextQuestion();
    }
  };

  return (
    <div className="container">
      <div className="card">

        <div style={{display: "flex", justifyContent: "space-between"}}>
          <div>Question {currentIndex + 1} / {questions.length}</div>
          <Timer onTimeUp={onTimeUp} />
        </div>

        <div style={{marginTop: 20}}>
          <Suspense fallback={<div>Loading question...</div>}>
            <QuestionItem />
          </Suspense>
        </div>

        <div className="footer">
          <div>Selected: {selected[currentIndex] ?? '-'}</div>
          <button className="btn" onClick={nextManual}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
