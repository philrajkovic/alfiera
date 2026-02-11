import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Setzt das Fenster bei jedem Pfadwechsel an den Anfang
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}