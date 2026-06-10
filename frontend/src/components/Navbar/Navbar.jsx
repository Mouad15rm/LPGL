import { NavLink } from "react-router-dom";
import { profileList } from "../../services/creditProfiles";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navigation principale">
        <NavLink className="navbar__brand" to="/" aria-label="Accueil">
          <img src="/logo.png" alt="Jet Salaf Logo" />
        </NavLink>

        <div className="navbar__links">
          {profileList.map((profile) => (
            <NavLink
              key={profile.id}
              className={({ isActive }) =>
                `navbar__link ${isActive ? "is-active" : ""}`.trim()
              }
              end={profile.simulatorPath === "/"}
              to={profile.simulatorPath}
            >
              {profile.navLabel}
            </NavLink>
          ))}
          
          {/* Nouveau lien Contactez-nous inséré de manière propre */}
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              `navbar__link ${isActive ? "is-active" : ""}`.trim()
            }
          >
            Contactez-nous
          </NavLink>
        </div>

        <a className="navbar__cta" href="#espace-client">
          Espace client
        </a>
      </nav>
    </header>
  );
}