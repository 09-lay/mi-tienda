import React from 'react';
import './Metodologias.css';

const Metodologias = () => {
  return (
    <div className="metodologias-container">
      <div className="metodologias-header">
        <h1>GitHub</h1>
        <p>Infórmate sobre GitHub.</p>
      </div>

      <div className="timeline">
        {/* Paso 1 */}
        <div className="timeline-item">
          <div className="timeline-number">1</div>
          <div className="timeline-content">
            <h3>¿Qué es GitHub?</h3>
            <p>GitHub es la plataforma de desarrollo de software más grande y popular del mundo. En términos sencillos, es un lugar donde los programadores "almacenan" su código, colaboran con otros y llevan un control de todos los cambios que realizan en sus proyectos.</p>
          </div>
        </div>

        {/* Paso 2 */}
        <div className="timeline-item">
          <div className="timeline-number">2</div>
          <div className="timeline-content">
            <h3>¿Para qué se utiliza GitHub?</h3>
            <p>GitHub es mucho más que un simple "almacén" de archivos; es el centro de operaciones para el ciclo de vida de un software. Se utiliza principalmente para los siguientes objetivos:</p>
            <ul className="custom-list">
              <li>Control de Versiones (El "Seguro de Vida" del Código)</li>
              <li>Trabajo en Equipo (Colaboración)</li>
              <li>Código Abierto (Open Source)</li>
              <li>Automatización y Despliegue (CI/CD)</li>
              <li>Portafolio Profesional</li>
            </ul>
          </div>
        </div>

        {/* Paso 3 */}
        <div className="timeline-item">
          <div className="timeline-number">3</div>
          <div className="timeline-content">
            <h3>¿Qué es un repositorio?</h3>
            <p>Es un lugar centralizado donde se almacena y gestiona código, datos o documentos relacionados con un proyecto o aplicación. En el contexto de GitHub, es un espacio donde se almacena y gestiona el código de un proyecto.</p>
          </div>
        </div>
      </div>

      {/* Sección del Video Actualizada */}
      <div className="video-wrapper">
        <div className="video-info">
          <h2>Video Explicativo</h2>
          <p>Mira más información sobre cómo funciona GitHub en este video.</p>
        </div>
        <div className="video-frame">
          <iframe
            width="100%"
            height="315"
            src="https://www.youtube.com/embed/W-CcAhtfIOo"
            title="¿Qué es GitHub?"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Metodologias;