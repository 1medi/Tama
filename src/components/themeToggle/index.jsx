"use client";

// The label that shows is picked in CSS from data-theme, so there is no flash
// and nothing to keep in sync with the script in the page head.
export default function ThemeToggle({ night, day }) {
  const toggle = () => {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Private browsing: the choice just won't be remembered.
    }
  };

  return (
    <button type="button" className="tm-theme" onClick={toggle}>
      <span className="tm-when-light">&#9790; {night}</span>
      <span className="tm-when-dark">&#9728; {day}</span>
    </button>
  );
}
