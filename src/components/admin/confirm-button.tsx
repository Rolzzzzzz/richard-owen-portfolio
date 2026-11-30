"use client";

/** Submit button that asks for confirmation first (used for deletes). */
export function ConfirmButton({ children, message }: { children: React.ReactNode; message: string }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
      className="rounded-md border border-line px-3 py-1.5 text-sm text-danger transition-colors hover:border-danger"
    >
      {children}
    </button>
  );
}
