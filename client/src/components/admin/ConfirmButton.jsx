'use client';

/** Submit button that asks for confirmation first (for deletes). */
export default function ConfirmButton({ message, className, children }) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}
    >
      {children}
    </button>
  );
}
