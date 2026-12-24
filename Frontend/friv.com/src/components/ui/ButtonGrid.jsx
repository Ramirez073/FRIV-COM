export default function ButtonGrid({ children, className = "", ...props }) {
  return (
    <div className={`d-grid gap-2 d-md-block ${className}`} {...props}>
      {children}
    </div>
  );
}
