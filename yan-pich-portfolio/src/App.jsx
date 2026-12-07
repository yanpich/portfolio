import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import AdminPortal from "./components/AdminPortal";
import AmbientBackground from "./components/AmbientBackground";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import SeoHead from "./components/SeoHead";
import Skills from "./components/Skills";
import WelcomeLoader from "./components/WelcomeLoader";
import { PortfolioProvider } from "./context/PortfolioContext";

function checkIsAdminRoute() {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname.replace(/\/+$/, "");
  const hash = window.location.hash.replace(/\/+$/, "");
  return path.endsWith("/admin") || hash === "#/admin" || hash === "#admin";
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(checkIsAdminRoute);

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(checkIsAdminRoute());
    window.addEventListener("popstate", syncRoute);
    window.addEventListener("hashchange", syncRoute);
    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("hashchange", syncRoute);
    };
  }, []);

  const exitAdmin = () => {
    if (window.location.pathname.replace(/\/+$/, "").endsWith("/admin")) {
      window.history.pushState({}, "", "/");
    } else if (window.location.hash) {
      window.history.pushState({}, "", window.location.pathname || "/");
    }
    setIsAdminRoute(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <SeoHead isAdminRoute={isAdminRoute} />
        <div className="relative min-h-screen overflow-x-hidden bg-[#010104] text-[#f1f5f9]">
          <AmbientBackground />
          {isAdminRoute ? (
            <AdminPortal onExitAdmin={exitAdmin} />
          ) : (
            <>
              <WelcomeLoader />
              <Navbar />
              <main className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-12">
                <Hero />
                <Experience />
                <Projects />
                <Skills />
                <Contact />
              </main>
              <Footer />
            </>
          )}
        </div>
      </PortfolioProvider>
    </MotionConfig>
  );
}
