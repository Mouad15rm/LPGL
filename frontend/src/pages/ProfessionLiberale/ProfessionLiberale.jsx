import CreditSimulator from "../../components/Simulator/CreditSimulator";
import { getCreditProfile, PROFILE_IDS } from "../../services/creditProfiles";

export default function ProfessionLiberale() {
  return (
    <CreditSimulator profile={getCreditProfile(PROFILE_IDS.professionLiberale)} />
  );
}
