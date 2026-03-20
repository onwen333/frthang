import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SignUpPage from './pages/SignUpPage/SignUpPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignUpPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="*" element={<div style={{ padding: 20 }}>404 - Trang không tìm thấy</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
