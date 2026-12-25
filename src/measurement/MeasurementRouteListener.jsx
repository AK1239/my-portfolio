import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PRODUCT_ROUTE_MAP } from "./constants.js";
import { captureSessionAttribution } from "./utm.js";
import { trackPageView, trackProductPageView } from "./events.js";

/**
 * Sends GA4 page_view on SPA route changes, captures UTMs, and product_page_view on product routes.
 */
const MeasurementRouteListener = () => {
  const location = useLocation();

  useEffect(() => {
    captureSessionAttribution(location.search);
    const pathWithSearch = `${location.pathname}${location.search}`;
    trackPageView(pathWithSearch);

    // The host serves product pages with a trailing slash (/pesatrack/).
    const route = location.pathname.replace(/(.)\/+$/, "$1");
    const product = PRODUCT_ROUTE_MAP[route];
    if (product) {
      trackProductPageView({ product, page: product });
    }
  }, [location.pathname, location.search]);

  return null;
};

export default MeasurementRouteListener;
