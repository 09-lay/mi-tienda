import React from 'react';
import './Reels.css';

const Reels = () => {
  // IDs de Instagram (7 videos en total)
  const instagramIds = [
    "DTBN3GVj_pF", "DTLmuAhkbOh", "DTJlMSfDb4u", 
    "DTLneLdET5G", "DTLoA7BEWEV", "DTLorl0kR81", "DTLqiyjEao8"
  ];

  // IDs de TikTok (7 videos en total, incluyendo los últimos enviados)
  const tiktokIds = [
    "7313661138241424646", "7311409848395566341", "7313017772658822406",
    "7311404118020148486", "7311406859421519110", "7311400827253017862",
    "7313017772658822406" 
  ];

  return (
    <div className="reels-page">
      <h1 className="title">Nuestros Reels</h1>
      <div className="video-grid-container">
        {instagramIds.map((id, index) => (
          <div key={`insta-${index}`} className={`insta-widget-card border-${index % 3 === 0 ? 'red' : index % 3 === 1 ? 'blue' : 'purple'}`}>
            <iframe 
              src={`https://www.instagram.com/p/${id}/embed`} 
              frameBorder="0" scrolling="no" allowTransparency="true" allow="encrypted-media"
              title={`Insta ${index}`}
            ></iframe>
          </div>
        ))}
      </div>

      <hr className="custom-divider" />

      <h1 className="title">Nuestros TikToks</h1>
      <div className="video-grid-container">
        {tiktokIds.map((id, index) => (
          <div key={`tiktok-${index}`} className="insta-widget-card border-tiktok">
            <iframe 
              src={`https://www.tiktok.com/embed/v2/${id}`} 
              frameBorder="0" 
              allow="fullscreen; autoplay; encrypted-media" 
              title={`TikTok ${index}`}
              // IMPORTANTE: Estos atributos intentan forzar la carga en localhost
              referrerPolicy="no-referrer-when-downgrade"
              sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reels;