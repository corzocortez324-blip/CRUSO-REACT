import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TareasProvider } from './context/TareasContext';
import { Inicio } from './pages/Inicio';
import { NuevaTarea } from './pages/NuevaTarea';
import { DetalleTarea } from './pages/DetalleTarea';
import './App.css';

function App() {
  return (
    <TareasProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/nueva" element={<NuevaTarea />} />
          <Route path="/tarea/:id" element={<DetalleTarea />} />
        </Routes>
      </Router>
    </TareasProvider>
  );
}

export default App;
