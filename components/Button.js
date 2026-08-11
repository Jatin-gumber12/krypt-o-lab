export function Button({ children, variant = "primary", onClick }) {
  return (
    <button
      onClick={onClick}
      className={`btn ${
        variant === "primary" ? "btn-primary" : "btn-outline"
      }`}
    >
      {children}
    </button>
  );
}