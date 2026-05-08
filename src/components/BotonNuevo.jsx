import React from 'react';
import { Link } from 'react-router-dom';
import './BotonNuevo.css';

export function BotonNuevo() {
  return (
    <Link to="/nueva" className="boton-nuevo fab">
      <span className="fab-icon">+</span>
    </Link>
  );
}
