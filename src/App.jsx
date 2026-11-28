import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";
import MeasurementRouteListener from "./measurement/MeasurementRouteListener.jsx";
import HomePage from "./pages/HomePage";
import PesaTrackPage from "./pages/PesaTrackPage";
import NdotoniPage from "./pages/NdotoniPage";
import IntelyflowPage from "./pages/IntelyflowPage";

function App() {
  return (
    <>
      <ScrollToTop />
      <MeasurementRouteListener />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/intelyflow" element={<IntelyflowPage />} />
        <Route path="/pesatrack" element={<PesaTrackPage />} />
        <Route path="/ndotoni" element={<NdotoniPage />} />
      </Routes>
    </>
  );
}

export default App;
