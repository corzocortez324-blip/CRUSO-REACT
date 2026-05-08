import React, { createContext, useState, useCallback } from 'react';
import { tareasIniciales } from '../data/tareas';

export const TareasContext = createContext();

export function TareasProvider({ children }) {
  const [tareas, setTareas] = useState(tareasIniciales);

  const agregarTarea = useCallback((titulo, materia, fecha) => {
    const nuevaTarea = {
      id: Math.max(...tareas.map(t => t.id), 0) + 1,
      titulo,
      materia,
      fecha,
      completada: false
    };
    setTareas([...tareas, nuevaTarea]);
    return nuevaTarea;
  }, [tareas]);

  const actualizarTarea = useCallback((id, updates) => {
    setTareas(tareas.map(t => t.id === id ? { ...t, ...updates } : t));
  }, [tareas]);

  const eliminarTarea = useCallback((id) => {
    setTareas(tareas.filter(t => t.id !== id));
  }, [tareas]);

  const toggleTarea = useCallback((id) => {
    setTareas(tareas.map(t => t.id === id ? { ...t, completada: !t.completada } : t));
  }, [tareas]);

  const obtenerTarea = useCallback((id) => {
    return tareas.find(t => t.id === id);
  }, [tareas]);

  const tareasPendientes = tareas.filter(t => !t.completada).length;

  const value = {
    tareas,
    tareasPendientes,
    agregarTarea,
    actualizarTarea,
    eliminarTarea,
    toggleTarea,
    obtenerTarea
  };

  return (
    <TareasContext.Provider value={value}>
      {children}
    </TareasContext.Provider>
  );
}
