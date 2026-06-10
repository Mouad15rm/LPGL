import { FaFacebook, FaLinkedin, FaInstagram, FaYoutube, FaChevronRight } from "react-icons/fa";
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-mega">
      <div className="footer-container">
        
        {/* Colonne 1 : Particuliers */}
        <div className="footer-col">
          <h4>Particuliers</h4>
          <ul>
            <li><FaChevronRight className="icon-s" /> Crédit automobile</li>
            <li><FaChevronRight className="icon-s" /> Crédit consommation</li>
            <li><FaChevronRight className="icon-s" /> Crédit immobilier</li>
            <li><FaChevronRight className="icon-s" /> Rachat de crédit conso</li>
            <li><FaChevronRight className="icon-s" /> Épargne & Placement</li>
          </ul>
        </div>

        {/* Colonne 2 : Professions libérales */}
        <div className="footer-col">
          <h4>Professions libérales</h4>
          <ul>
            <li><FaChevronRight className="icon-s" /> Crédit exploitation</li>
            <li><FaChevronRight className="icon-s" /> Crédit investissement</li>
            <li><FaChevronRight className="icon-s" /> Leasing matériel</li>
            <li><FaChevronRight className="icon-s" /> Rachat de crédits</li>
            <li><FaChevronRight className="icon-s" /> Crédit installation</li>
          </ul>
        </div>

        {/* Colonne 3 : Entreprises */}
        <div className="footer-col">
          <h4>Entreprises</h4>
          <ul>
            <li><FaChevronRight className="icon-s" /> Caution bancaire</li>
            <li><FaChevronRight className="icon-s" /> Crédit d'exploitation</li>
            <li><FaChevronRight className="icon-s" /> Factoring</li>
            <li><FaChevronRight className="icon-s" /> Financement Import</li>
            <li><FaChevronRight className="icon-s" /> Restructuration dettes</li>
          </ul>
        </div>

        {/* Colonne 4 : Quick links */}
        <div className="footer-col">
          <h4>Quick links</h4>
          <ul>
            <li>Qui sommes-nous</li>
            <li>Questions fréquentes</li>
            <li>Simulateur de capacité</li>
            <li>Espace Client</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Colonne 5 : Social media */}
        <div className="footer-col">
          <h4>Social media</h4>
          <div className="social-links">
            <a href="#"><FaFacebook /> Facebook</a>
            <a href="#"><FaInstagram /> Instagram</a>
            <a href="#"><FaLinkedin /> Linkedin</a>
            <a href="#"><FaYoutube /> Youtube</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2026 Jet Salaf Crédit. All rights reserved</p>
        <div className="legal">
          <span>Politique de Confidentialité</span>
          <span>Conditions Générales de Service</span>
        </div>
      </div>
    </footer>
  );
}