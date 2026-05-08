import React, { useState } from 'react';
import './FiltroBar.css';

export function FiltroBar({ filtroActual, onFiltroChange }) {
  const opciones = [
    { valor: 'todas', label: 'Todas' },
    { valor: 'pendientes', label: 'Pendientes' },
    { valor: 'completadas', label: 'Completadas' }
  ];

  return (
    <div className="filtro-bar">
      <div className="filtro-botones">
        {opciones.map(opcion => (
          <button
            key={opcion.valor}
            className={`filtro-btn ${filtroActual === opcion.valor ? 'activo' : ''}`}
            onClick={() => onFiltroChange(opcion.valor)}
          >
            {opcion.label}
          </button>
        ))}
      </div>
    </div>
  );
}
