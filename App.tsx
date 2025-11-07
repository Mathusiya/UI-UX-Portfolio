import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Resume } from "./components/Resume";
import { Home } from "./pages/Home";
import { LandingPagesIndex } from "./pages/LandingPagesIndex";
import { CaseStudy } from "./pages/CaseStudy";
import { Gallery } from "./pages/Gallery";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [projectId, setProjectId] = useState<string | null>(
    null,
  );

  // Handle navigation
  const handleNavigate = (page: string, section?: string) => {
    if (page.startsWith("case-study-")) {
      const id = page.replace("case-study-", "");
      setProjectId(id);
      setCurrentPage("case-study");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setCurrentPage(page);
      setProjectId(null);

      if (section) {
        // Navigate to home first, then scroll to section
        setTimeout(() => {
          const element = document.getElementById(section);
          if (element) {
            const offset = 80; // navbar height
            const elementPosition =
              element.getBoundingClientRect().top;
            const offsetPosition =
              elementPosition + window.pageYOffset - offset;

            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth",
            });
          }
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        if (hash.startsWith("case-study-")) {
          handleNavigate(hash);
        } else {
          handleNavigate(hash);
        }
      } else {
        handleNavigate("home");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () =>
      window.removeEventListener("popstate", handlePopState);
  }, []);

  // Update URL hash when page changes
  useEffect(() => {
    const hash =
      currentPage === "home"
        ? ""
        : currentPage === "case-study" && projectId
          ? `case-study-${projectId}`
          : currentPage;

    if (hash) {
      window.history.pushState(null, "", `#${hash}`);
    } else {
      window.history.pushState(
        null,
        "",
        window.location.pathname,
      );
    }
  }, [currentPage, projectId]);

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={handleNavigate} />;
      case "landing-pages":
        return (
          <LandingPagesIndex onNavigate={handleNavigate} />
        );
      case "case-study":
        return (
          <CaseStudy
            projectId={projectId || "default"}
            onNavigate={handleNavigate}
          />
        );
      case "gallery":
        return <Gallery />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      <main className="flex-grow">{renderPage()}</main>

      <Footer />

      {/* Hidden Resume for PDF Generation */}
      <div
        style={{
          position: "absolute",
          left: "-9999px",
          top: "-9999px",
        }}
      >
        <Resume />
      </div>
    </div>
  );
}