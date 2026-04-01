import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './LandingPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rota Padrão - Português */}
        <Route path="/" element={<LandingPage lang="pt" />} />

        {/* Rota Inglês */}
        <Route path="/english" element={<LandingPage lang="en" />} />

        {/* Rota Espanhol (Suporta /spanish e /Spanish) */}
        <Route path="/spanish" element={<LandingPage lang="es" />} />
        <Route path="/Spanish" element={<LandingPage lang="es" />} />

        {/* Redirecionamento de segurança para qualquer rota inexistente */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
