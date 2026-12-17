export function HomeIcon({ name, size = 16, className = '' }) {
  return (
    <span className={`material-symbols-outlined home-icon ${className}`} style={{ '--icon-size': `${size}px` }} aria-hidden="true">
      {name}
    </span>
  );
}
