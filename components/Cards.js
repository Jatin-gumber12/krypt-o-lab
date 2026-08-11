export default function Card({ children }) {
  return (
    <div className="glass p-6 glow transition-all duration-300">
      {children}
    </div>
  );
}