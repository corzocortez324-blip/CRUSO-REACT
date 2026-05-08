import React, { useContext } from 'react';
import { TareaCard } from './TareaCard';
import { TareasContext } from '../context/TareasContext';
import './ListaTareas.css';

export function ListaTareas({ filtro = 'todas' }) {
  const { tareas } = useContext(TareasContext);

  let tareasFiltrales = tareas;

  if (filtro === 'pendientes') {
    tareasFiltrales = tareas.filter(t => !t.completada);
  } else if (filtro === 'completadas') {
    tareasFiltrales = tareas.filter(t => t.completada);
  }

  if (tareasFiltrales.length === 0) {
    return (
      <div className="lista-vacia">
        <p>
          {filtro === 'pendientes' && 'No hay tareas pendientes'}
          {filtro === 'completadas' && 'No hay tareas completadas'}
          {filtro === 'todas' && 'No hay tareas disponibles'}
        </p>
      </div>
    );
  }

  return (
    <div className="lista-tareas">
      {tareasFiltrales.map(tarea => (
        <TareaCard key={tarea.id} {...tarea} />
      ))}
    </div>
  );
}
