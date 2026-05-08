import React, { useState } from 'react';
import { Header } from '../components/Header';
import { ListaTareas } from '../components/ListaTareas';
import { FiltroBar } from '../components/FiltroBar';
import { BotonNuevo } from '../components/BotonNuevo';
import './Inicio.css';

export function Inicio() {
  const [filtro, setFiltro] = useState('todas');

  return (
    <div className="pagina-inicio">
      <Header />
      <FiltroBar filtroActual={filtro} onFiltroChange={setFiltro} />
      <main className="contenedor-principal">
        <ListaTareas filtro={filtro} />
      </main>
      <BotonNuevo />
    </div>
  );
}
