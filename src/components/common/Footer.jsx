import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>🍲 KUPIKA</h3>
          <p>Des repas africains séchés qui se conservent sans électricité</p>
        </div>

        <div className="footer-section">
          <h4>Liens utiles</h4>
          <ul>
            <li><a href="/menu">Notre menu</a></li>
            <li><a href="/about">À propos</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li>📞 +237 6 XX XX XX XX</li>
            <li>📧 contact@kupika.com</li>
            <li>📍 Douala, Cameroun</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 KUPIKA. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;