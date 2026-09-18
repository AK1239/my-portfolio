import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { captureSessionAttribution, trackPageView } from "./index.js";

/**
 * Sends GA4 page_view on SPA route changes and captures UTMs when present in the URL.
 */
const MeasurementRouteListener = () => {
  const location = useLocation();

  useEffect(() => {
    captureSessionAttribution(location.search);
    const pathWithSearch = `${location.pathname}${location.search}`;
    trackPageView(pathWithSearch);
  }, [location.pathname, location.search]);

  return null;
};

export default MeasurementRouteListener;
