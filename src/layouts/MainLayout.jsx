import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/**
 * Scrolls the page to the top whenever the route changes.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

function MainLayout() {
  return (
    <>
      {/* Scroll to top on every route */}
      <ScrollToTop />

      {/* Website Header */}
      <Navbar />

      {/* Main Content */}
      <main
        style={{
          minHeight: "100vh",
          background: "#f8f9fb",
        }}
      >
        <Outlet />
      </main>

      {/* Website Footer */}
      <Footer />
    </>
  );
}

export default MainLayout;