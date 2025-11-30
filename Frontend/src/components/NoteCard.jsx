import { Link } from "react-router-dom";
import logo from "../vite.svg";

const NoteCard = ({ filteredNotes }) => {
  if (!filteredNotes || filteredNotes.length === 0) {
    return <p className="text-center text-gray-500">No notes found.</p>;
  }

  return (
    <div className="grid w-max grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {filteredNotes.map((note) => {
        const isFree = note.type === "free";
        return (
          <div
            key={note._id}
            className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 w-full max-w-sm"
          >
            {/* ===== Image Section ===== */}
            <Link
              to={`/notes/${note._id}`}
              className="block overflow-hidden h-40"
            >
              <img
                src={logo}
                alt={note.title}
                className="aspect-video w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            {/* ===== Content Section ===== */}
            <div className="flex-1 flex flex-col p-4">
              <div className="flex-1">
                <p className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
                  {note.subject}
                </p>
                <Link to={`/notes/${note._id}`}>
                  <h2 className="mt-1 text-base font-bold text-slate-800 line-clamp-2 hover:text-indigo-700">
                    {note.title}
                  </h2>
                </Link>
                <p className="mt-2 text-xs text-slate-500 line-clamp-1">
                  {note.description || "Click to view details"}
                </p>
              </div>

              {/* ===== Type Badge ===== */}
              <div className="mt-3">
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wider ${
                    isFree
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {note.type}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NoteCard;
