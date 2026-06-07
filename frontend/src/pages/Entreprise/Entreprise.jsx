import CreditSimulator from "../../components/Simulator/CreditSimulator";
import { getCreditProfile, PROFILE_IDS } from "../../services/creditProfiles";

export default function Entreprise() {
  return <CreditSimulator profile={getCreditProfile(PROFILE_IDS.entreprise)} />;
}
