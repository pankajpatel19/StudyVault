import { useEffect, useState } from "react";
import { Loader, BookOpen, ArrowRight, Calendar, Tag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import logo from "../vite.svg";

const NoteCard = ({ note }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/notes/${note._id}`);
  };

  return (
    <button
      onClick={handleClick}
      className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-300 text-left w-full hover:-translate-y-1"
    >
      <div className="h-3 bg-gradient-to-r from-blue-500 to-purple-500"></div>
      <div className="p-6">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
          {note.title}
        </h3>

        {/* Subject Badge */}
        <div className="flex items-center gap-2 mb-3">
          <Tag className="w-4 h-4 text-blue-600" />
          <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
            {note.subject}
          </span>
        </div>

        {/* Description */}
        {/* <p className="text-gray-600 text-sm line-clamp-2 mb-4">
          {note.description || note.content}
        </p> */}

        {/* Footer */}
        {/* <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <Calendar className="w-4 h-4" />
            <span>
              {new Date(note.createdAt).toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div> */}

        {/* Price/Type Badge */}
        {/* {note.type === "paid" ? (
            <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
              ₹{note.price}
            </span>
          ) : (
            <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
              Free
            </span>
          )}
        </div> */}

        {/* Read More Indicator */}
        <div className="mt-4 flex items-center gap-2 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-sm font-medium">View Note</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </button>
  );
};

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");
      setNotes(res.data.slice(0, 6));
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Featured Notes
            </h1>
          </div>
          <p className="text-gray-600 text-lg mt-2 max-w-2xl">
            Discover and explore our curated collection of study materials to
            enhance your learning journey.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader className="w-8 h-8 text-blue-600 animate-spin mb-4" />
            <p className="text-gray-600 font-medium">Loading your notes...</p>
          </div>
        ) : notes.length > 0 ? (
          <>
            <div className="mb-6 text-sm text-gray-600">
              Showing <span className="font-semibold">{notes.length}</span>{" "}
              featured note{notes.length !== 1 ? "s" : ""}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...new Set(notes.map((note) => note.subject))].map(
                (subject, index) => (
                  <div
                    key={index}
                    className="bg-white border-2 border-gray-200 rounded-xl shadow-md hover:shadow-xl p-8 flex flex-col items-center justify-center text-center font-bold text-gray-800 hover:bg-gradient-to-br hover:from-blue-50 hover:to-blue-100 hover:border-blue-300 transition-all duration-300 cursor-pointer transform hover:scale-105 group min-h-48"
                  >
                    <Link
                      to={`/notes/subject/${encodeURIComponent(subject)}`}
                      key={index}
                      className=""
                    >
                      <img
                        src={logo}
                        alt={subject}
                        className="w-16 h-16 object-contain mb-4 group-hover:scale-110 transition-transform duration-300"
                      />
                      <p className="text-lg text-gray-800 group-hover:text-blue-700 transition-colors duration-300">
                        {subject}
                      </p>
                    </Link>
                  </div>
                )
              )}
            </div>

            {/* CTA Section */}
            <div className="text-center mt-12 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Want to see more?
              </h2>
              <p className="text-gray-600 mb-6">
                Browse our complete collection of study materials.
              </p>
              <a
                href="/notes"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                Browse All Notes
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <BookOpen className="w-16 h-16 text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg font-medium">No notes yet</p>
            <p className="text-gray-400 mt-2 mb-6">
              Start creating your first note to get started
            </p>
            {/* <Link
              to="/uploadNote"
              className="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Create First Note
              <ArrowRight className="w-4 h-4" />
            </Link> */}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
