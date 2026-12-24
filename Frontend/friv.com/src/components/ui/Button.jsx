export default function Button({ texto, className = "", ...props }) {
  return (
    <button type="button" className={`btn ${className}`} {...props}>
      {texto}
    </button>
  );
}
