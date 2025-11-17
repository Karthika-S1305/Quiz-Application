import React from 'react';
import { useQuiz } from '../context/QuizContext';

const QuestionItem = () => {
  const { questions, currentIndex, selected, selectOption } = useQuiz();
  const q = questions[currentIndex];

  return (
    <div>
      <div className="question">{currentIndex + 1}. {q.question}</div>

      <div className="options">
        {q.options.map((opt) => {
          const isSel = selected[currentIndex] === opt;
          return (
            <div
              key={opt}
              className={`option ${isSel ? 'selected' : ''}`}
              onClick={() => selectOption(opt)}
            >
              {opt}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionItem;
