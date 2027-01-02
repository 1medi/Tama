// Link to another site. Screen readers hear that it opens a new tab.
export default function External({ t, href, className, children }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}<span className="sr-only"> {t.newTab}</span>
    </a>
  );
}
