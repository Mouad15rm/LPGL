import CreditRequestForm from "../../components/RequestForm/CreditRequestForm";
import { requestFormConfigs } from "../../services/requestForms";
import { PROFILE_IDS } from "../../services/creditProfiles";

export default function EntrepriseRequest() {
  return (
    <CreditRequestForm config={requestFormConfigs[PROFILE_IDS.entreprise]} />
  );
}
