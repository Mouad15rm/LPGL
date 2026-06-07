import { NavLink } from "react-router-dom";
import { profileList } from "../../services/creditProfiles";

export default function ProfileTabs() {
  return (
    <nav className="profile-tabs" aria-label="Profils de simulation">
      {profileList.map((profile) => (
        <NavLink
          key={profile.id}
          className={({ isActive }) =>
            `profile-tabs__item ${isActive ? "is-active" : ""}`.trim()
          }
          end={profile.simulatorPath === "/"}
          to={profile.simulatorPath}
        >
          {profile.tabLabel}
        </NavLink>
      ))}
    </nav>
  );
}
