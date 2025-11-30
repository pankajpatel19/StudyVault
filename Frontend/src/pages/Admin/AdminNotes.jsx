import { useEffect, useState } from "react";
import API from "../../api/api";
import { Loader, BookOpen, Upload } from "lucide-react";
import logo from "../../vite.svg";
import { Link } from "react-router-dom";

const AdminNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subjectFilter, setSubjectFilter] = useState("all"); // all or specific subject
  const [searchTerm, setSearchTerm] = useState("");

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");

      setNotes(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Get unique subjects
  const subjects = ["all", ...new Set(notes.map((note) => note.subject))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              All Notes
            </h1>
          </div>
          <p className="text-gray-600 text-lg mt-2">
            Explore our comprehensive collection of study materials
          </p>
          <Link
            to="/admin/uploadNote"
            className="inline-flex mt-5 items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            <Upload className="w-5 h-5" />
            Upload Note
          </Link>
        </div>

        {/* Subject Dropdown */}
        <div className="mb-6 max-w-xs">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
          >
            {subjects.map((subj) => (
              <option key={subj} value={subj}>
                {subj === "all" ? "All Subjects" : subj}
              </option>
            ))}
          </select>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader className="w-8 h-8 text-blue-600 animate-spin mb-4" />
            <p className="text-gray-600 font-medium">Loading notes...</p>
          </div>
        ) : notes.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...new Set(notes.map((note) => note.subject))].map(
                (subject, index) => (
                  <div
                    key={index}
                    className="bg-white border-2 border-gray-200 rounded-xl shadow-md hover:shadow-xl p-8 flex flex-col items-center justify-center text-center font-bold text-gray-800 hover:bg-gradient-to-br hover:from-blue-50 hover:to-blue-100 hover:border-blue-300 transition-all duration-300 cursor-pointer transform hover:scale-105 group min-h-48"
                  >
                    <Link
                      to={`/admin/notes/subject/${encodeURIComponent(subject)}`}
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
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <BookOpen className="w-16 h-16 text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg font-medium">No notes found</p>
            <p className="text-gray-400 mt-2">
              {searchTerm
                ? "Try adjusting your search terms"
                : "No notes available for this filter"}
            </p>
            <Link
              to="/admin/uploadNote"
              className="inline-flex mt-5 items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <Upload className="w-5 h-5" />
              Upload Note
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminNotes;
