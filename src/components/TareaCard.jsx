import React, { useContext } from 'react';
import './TareaCard.css';
import { TareasContext } from '../context/TareasContext';

export function TareaCard({ id, titulo, materia, fecha, completada }) {
  const { toggleTarea, eliminarTarea } = useContext(TareasContext);

  const formatearFecha = (fechaString) => {
    const opciones = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(fechaString).toLocaleDateString('es-ES', opciones);
  };

  return (
    <div className={`tarea-card ${completada ? 'completada' : 'pendiente'}`}>
      <div className="tarea-content">
        <div className="tarea-header">
          <h3 className="tarea-titulo">{titulo}</h3>
          <span className={`tarea-estado ${completada ? 'completada' : 'pendiente'}`}>
            {completada ? '✓ Completada' : '○ Pendiente'}
          </span>
        </div>
        <p className="tarea-materia">{materia}</p>
        <p className="tarea-fecha">📅 {formatearFecha(fecha)}</p>
      </div>
      <div className="tarea-actions">
        <button
          className={`btn-toggle ${completada ? 'revertir' : 'completar'}`}
          onClick={() => toggleTarea(id)}
          title={completada ? 'Marcar pendiente' : 'Marcar completada'}
        >
          {completada ? 'Revertir' : 'Completar'}
        </button>
        <button
          className="btn-eliminar"
          onClick={() => eliminarTarea(id)}
          title="Eliminar tarea"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
