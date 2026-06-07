import CreditRequestForm from "../../components/RequestForm/CreditRequestForm";
import { requestFormConfigs } from "../../services/requestForms";
import { PROFILE_IDS } from "../../services/creditProfiles";

export default function ProfessionLiberaleRequest() {
  return (
    <CreditRequestForm
      config={requestFormConfigs[PROFILE_IDS.professionLiberale]}
    />
  );
}
