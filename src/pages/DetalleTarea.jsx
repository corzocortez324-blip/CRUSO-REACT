import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TareasContext } from '../context/TareasContext';
import './DetalleTarea.css';

export function DetalleTarea() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { obtenerTarea, toggleTarea, eliminarTarea } = useContext(TareasContext);

  const tarea = obtenerTarea(parseInt(id));

  if (!tarea) {
    return (
      <div className="pagina-detalle tarea-no-encontrada">
        <div className="detalle-container">
          <h1>Tarea no encontrada</h1>
          <button onClick={() => navigate('/')} className="btn-volver">
            Volver a tareas
          </button>
        </div>
      </div>
    );
  }

  const formatearFecha = (fechaString) => {
    const opciones = { 
      weekday: 'long',
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    };
    return new Date(fechaString).toLocaleDateString('es-ES', opciones);
  };

  const diasRestantes = () => {
    const hoy = new Date();
    const fecha = new Date(tarea.fecha);
    const diferencia = fecha - hoy;
    const dias = Math.ceil(diferencia / (1000 * 60 * 60 * 24));
    
    if (dias < 0) return `${Math.abs(dias)} días atrasada`;
    if (dias === 0) return 'Hoy';
    if (dias === 1) return 'Mañana';
    return `En ${dias} días`;
  };

  return (
    <div className="pagina-detalle">
      <div className="detalle-container">
        <div className="detalle-header">
          <button
            className="btn-volver"
            onClick={() => navigate('/')}
            title="Volver atrás"
          >
            ← Volver
          </button>
        </div>

        <div className={`detalle-card ${tarea.completada ? 'completada' : 'pendiente'}`}>
          <div className="detalle-titulo-section">
            <h1 className="detalle-titulo">{tarea.titulo}</h1>
            <span className={`detalle-estado ${tarea.completada ? 'completada' : 'pendiente'}`}>
              {tarea.completada ? '✓ Completada' : '○ Pendiente'}
            </span>
          </div>

          <div className="detalle-info">
            <div className="info-item">
              <label>Materia</label>
              <p>{tarea.materia}</p>
            </div>

            <div className="info-item">
              <label>Fecha de entrega</label>
              <p>{formatearFecha(tarea.fecha)}</p>
              <p className="tiempo-restante">{diasRestantes()}</p>
            </div>

            <div className="info-item">
              <label>Estado</label>
              <p>{tarea.completada ? 'Completada' : 'Pendiente'}</p>
            </div>
          </div>

          <div className="detalle-acciones">
            <button
              className={`btn-action ${tarea.completada ? 'revertir' : 'completar'}`}
              onClick={() => toggleTarea(tarea.id)}
            >
              {tarea.completada ? 'Marcar como pendiente' : 'Marcar como completada'}
            </button>
            <button
              className="btn-action eliminar"
              onClick={() => {
                eliminarTarea(tarea.id);
                navigate('/');
              }}
            >
              Eliminar tarea
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
