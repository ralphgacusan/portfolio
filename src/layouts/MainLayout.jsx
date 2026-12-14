import PortfolioChat from "../components/PortfolioChat/PortfolioChat";
import { ImageViewerProvider } from "../components/ImageViewer/ImageViewer";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

export default function MainLayout() {
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("home-page", location.pathname === "/");
    return () => document.documentElement.classList.remove("home-page");
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== "/" || !("IntersectionObserver" in window)) return;
    const screens = document.querySelectorAll("main .section");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("section--active", entry.isIntersecting));
    }, { threshold: 0.5 });
    screens.forEach((screen) => observer.observe(screen));
    return () => observer.disconnect();
  }, [location.pathname]);

  // Handles /#section links coming from another page (e.g. /projects -> /#contact)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
      });
    } else {
      window.scrollTo(0, 0);
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <ImageViewerProvider key={location.pathname}>
        <Navbar key={location.pathname} />
        <main id="main-content" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
      </ImageViewerProvider>
      <PortfolioChat />
    </>
  );
}
