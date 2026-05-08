import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TareasContext } from '../context/TareasContext';
import './NuevaTarea.css';

export function NuevaTarea() {
  const navigate = useNavigate();
  const { agregarTarea } = useContext(TareasContext);
  
  const [formData, setFormData] = useState({
    titulo: '',
    materia: '',
    fecha: ''
  });

  const [errores, setErrores] = useState({});

  const materias = [
    'Matemáticas',
    'Física',
    'Química',
    'Informática',
    'Humanidades',
    'Inglés',
    'Español',
    'Historia',
    'Biología',
    'Educación Física'
  ];

  const validar = () => {
    const nuevosErrores = {};
    
    if (!formData.titulo.trim()) {
      nuevosErrores.titulo = 'El título es requerido';
    }
    if (!formData.materia) {
      nuevosErrores.materia = 'Debe seleccionar una materia';
    }
    if (!formData.fecha) {
      nuevosErrores.fecha = 'La fecha es requerida';
    }
    
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errores[name]) {
      setErrores(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validar()) {
      return;
    }

    agregarTarea(formData.titulo, formData.materia, formData.fecha);
    navigate('/');
  };

  return (
    <div className="pagina-nueva-tarea">
      <div className="formulario-container">
        <div className="formulario-header">
          <h1>Nueva Tarea</h1>
          <button
            className="btn-cerrar"
            onClick={() => navigate('/')}
            title="Volver atrás"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="formulario-tarea">
          <div className="form-group">
            <label htmlFor="titulo">Título de la tarea</label>
            <input
              type="text"
              id="titulo"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              placeholder="Ej: Parcial de Cálculo"
              className={errores.titulo ? 'error' : ''}
            />
            {errores.titulo && <p className="error-msg">{errores.titulo}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="materia">Materia</label>
            <select
              id="materia"
              name="materia"
              value={formData.materia}
              onChange={handleChange}
              className={errores.materia ? 'error' : ''}
            >
              <option value="">-- Seleccionar materia --</option>
              {materias.map(mat => (
                <option key={mat} value={mat}>
                  {mat}
                </option>
              ))}
            </select>
            {errores.materia && <p className="error-msg">{errores.materia}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="fecha">Fecha de entrega</label>
            <input
              type="date"
              id="fecha"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              className={errores.fecha ? 'error' : ''}
            />
            {errores.fecha && <p className="error-msg">{errores.fecha}</p>}
          </div>

          <div className="form-acciones">
            <button type="submit" className="btn-guardar">
              Guardar Tarea
            </button>
            <button
              type="button"
              className="btn-cancelar"
              onClick={() => navigate('/')}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
