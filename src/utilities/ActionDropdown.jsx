import { useState } from "react";

export default function ActionDropdown({ toolId }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Bouton principal */}
      <button
        onClick={() => setOpen(!open)}
        className="px-2 py-1 border rounded hover:bg-gray-100 dark:hover:bg-neutral-700"
      >
        ⋮
      </button>

      {/* Menu déroulant */}
      {open && (
        <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-neutral-800 border rounded shadow-lg z-10">
          <button
            onClick={() => console.log("Éditer tool:", toolId)}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-neutral-700"
          >
            Éditer
          </button>
          <button
            onClick={() => console.log("Supprimer tool:", toolId)}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-neutral-700"
          >
            Supprimer
          </button>
        </div>
      )}
    </div>
  );
}
