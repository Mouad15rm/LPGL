import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PageLoader from "../components/PageLoader";

const Particulier = lazy(() => import("../pages/Particulier/Particulier"));
const Entreprise = lazy(() => import("../pages/Entreprise/Entreprise"));
const ProfessionLiberale = lazy(() =>
  import("../pages/ProfessionLiberale/ProfessionLiberale")
);
const ParticulierRequest = lazy(() =>
  import("../pages/Requests/ParticulierRequest")
);
const EntrepriseRequest = lazy(() =>
  import("../pages/Requests/EntrepriseRequest")
);
const ProfessionLiberaleRequest = lazy(() =>
  import("../pages/Requests/ProfessionLiberaleRequest")
);

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Particulier />} />
          <Route path="demande-particulier" element={<ParticulierRequest />} />
          <Route path="entreprises" element={<Entreprise />} />
          <Route path="demande-entreprise" element={<EntrepriseRequest />} />
          <Route
            path="professions-liberales"
            element={<ProfessionLiberale />}
          />
          <Route
            path="demande-profession-liberale"
            element={<ProfessionLiberaleRequest />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
