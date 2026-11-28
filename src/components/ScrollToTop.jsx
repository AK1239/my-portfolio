import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets scroll position on client-side route changes (e.g. home → project detail).
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;