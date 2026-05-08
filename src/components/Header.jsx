import React, { useContext } from 'react';
import { TareasContext } from '../context/TareasContext';
import './Header.css';

export function Header() {
  const { tareasPendientes, tareas } = useContext(TareasContext);
  
  const tareasCompletadas = tareas.filter(t => t.completada).length;

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">TaskUPC</h1>
        <div className="header-stats">
          <span className="stat">
            <strong>{tareasPendientes}</strong> pendientes
          </span>
          <span className="stat">
            <strong>{tareasCompletadas}</strong> completadas
          </span>
          <span className="stat">
            <strong>{tareas.length}</strong> total
          </span>
        </div>
      </div>
    </header>
  );
}
