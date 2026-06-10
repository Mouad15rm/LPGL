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

// 1. Importation asynchrone de ta nouvelle page de contact
const ContacterNous = lazy(() => import("../pages/Contact/ContacterNous.jsx"));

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
          
          {/* 2. Déclaration de la route pour le formulaire de contact */}
          <Route path="contact" element={<ContacterNous />} />

          {/* Redirection automatique si l'URL ne correspond à rien (laisser en dernier) */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}