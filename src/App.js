import React from 'react';
import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import Quiz from './quiz/Quiz';
import Result from './quiz/Results';
import { QuizProvider } from './context/QuizContext';


const App = () => {
  return (
    <div className='App'>
       <QuizProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/quiz" replace />} />
        <Route path="/quiz" element={<Quiz/>} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </QuizProvider>
    </div>
  );
};

export default App;
