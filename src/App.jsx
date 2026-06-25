import { useEffect } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import StorySection from "./components/StorySection";
import Footer from "./components/Footer";
import { storySections } from "./data/content";

export default function App() {
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const interactiveEl = e.target.closest("a, button");
      if (!interactiveEl) return;

      const ariaLabel = interactiveEl.getAttribute("aria-label");
      const isMenuToggle = ariaLabel === "Menu";
      const isDropdownButton = 
        interactiveEl.textContent?.includes("Shop All Categories") || 
        interactiveEl.closest("button")?.textContent?.includes("Shop All Categories");

      // Block navigation links, CTA actions, and mock buttons
      if (!isMenuToggle && !isDropdownButton) {
        e.preventDefault();
        alert("not finished");
      }
    };

    document.addEventListener("click", handleGlobalClick);
    return () => {
      document.removeEventListener("click", handleGlobalClick);
    };
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <AnnouncementBar />
      <Header />
      <Hero />

      {storySections.map((section) => (
        <StorySection key={section.id} section={section} />
      ))}

      <Footer />
    </div>
  );
}
