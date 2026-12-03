import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";
import MeasurementRouteListener from "./measurement/MeasurementRouteListener.jsx";
import HomePage from "./pages/HomePage";
import PesaTrackPage from "./pages/PesaTrackPage";
import NdotoniPage from "./pages/NdotoniPage";
import IntelyflowPage from "./pages/IntelyflowPage";
import PesaTrackCaseStudyPage from "./pages/PesaTrackCaseStudyPage";
import NotFoundPage from "./pages/NotFoundPage";
import useRouteSeo from "./seo/useRouteSeo.js";

function App() {
  useRouteSeo();

  return (
    <>
      <ScrollToTop />
      <MeasurementRouteListener />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/intelyflow" element={<IntelyflowPage />} />
        <Route path="/pesatrack" element={<PesaTrackPage />} />
        <Route path="/ndotoni" element={<NdotoniPage />} />
        <Route path="/case-studies/pesatrack" element={<PesaTrackCaseStudyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
