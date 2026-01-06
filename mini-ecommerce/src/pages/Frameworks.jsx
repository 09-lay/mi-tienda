import React from 'react';
import './Frameworks.css';

const Frameworks = () => {
  return (
    <div className="frameworks-container">
      <header className="frameworks-header">
        <h1>React y JavaScript</h1>
        <p>Informate sobre React y JavaScript.</p>
      </header>

      <section className="info-grid">
        <div className="info-card">
          <h3>¿Qué es React?</h3>
          <p>
            React (también llamado React.js o ReactJS) es una biblioteca de JavaScript de código abierto diseñada para crear interfaces de usuario (UI). Fue desarrollada por Facebook (ahora Meta) y se lanzó en 2013.
            A diferencia de otros marcos de trabajo (frameworks) que intentan controlar toda tu aplicación, React se enfoca exclusivamente en la capa de visualización, es decir, lo que el usuario ve y toca en la pantalla.
          </p>
        </div>

        <div className="info-card">
          <h3>¿Qué es JavaScript?</h3>
          <p>
            JavaScript (JS) es el lenguaje de programación que permite dar interactividad y dinamismo a las páginas web.
            Si comparamos una página web con un cuerpo humano:
            <ul className="custom-list">
              <li>HTML es el esqueleto (la estructura).</li>
              <li>CSS es la piel y la ropa (el diseño).</li>
              <li>JavaScript es el sistema nervioso (el movimiento y la lógica).</li>
            </ul>
          </p>
        </div>

        <div className="info-card">
          <h3>Relación de React y JavaScript</h3>
          <p>
            La relación es que React vive dentro de JavaScript. Para ser un buen desarrollador de React, primero debes entender los fundamentos de JavaScript (variables, funciones, arreglos, objetos), ya que React utiliza todas esas herramientas para facilitarte la creación de interfaces de usuario modernas.
          </p>
        </div>
      </section>

      <section className="video-section">
        <h2>Aprende más en estos videos</h2>
        
        {/* Primer Video */}
        <div className="video-responsive">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/YOyuGLYPBuM" 
            title="YouTube video player 1"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>

        {/* Segundo Video (Nuevo) */}
        <div className="video-responsive" style={{ marginTop: '20px' }}>
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/t78xTloLQ5g" 
            title="YouTube video player 2"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Frameworks;