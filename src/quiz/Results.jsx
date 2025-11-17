import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';

const Result = () => {
  const { score, questions, selected, resetQuiz } = useQuiz();
  const navigate = useNavigate();

  const restart = () => {
    resetQuiz();
    navigate('/quiz');
  };

  return (
    <div className="container">
      <div className="card result-big">

        <h2>Your Score</h2>
        <h1>{score} / {questions.length}</h1>

        <button className="btn" onClick={restart}>Restart</button>

        <h3 style={{marginTop: 20}}>Review Answers</h3>
        <ol>
          {questions.map((q, idx) => (
            <li key={q.id}>
              <strong>{q.question}</strong><br/>
              Correct: {q.answer}<br/>
              Your Answer: {selected[idx] ?? 'No answer'}
              <br/><br/>
            </li>
          ))}
        </ol>

      </div>
    </div>
  );
};

export default Result;
