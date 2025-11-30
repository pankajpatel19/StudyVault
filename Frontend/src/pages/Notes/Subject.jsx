import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/api";
import NoteCard from "../../components/NoteCard";
import { BookOpen, Search } from "lucide-react";

function Subject() {
  const { subject } = useParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState("all"); // all, free, paid

  // Fetch notes by subject
  const fetchNotesBySubject = async () => {
    try {
      const { data } = await API.get(`/notes/subject?subject=${subject}`);
      setNotes(data);
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  useEffect(() => {
    fetchNotesBySubject();
  }, [subject]);

  // Filter + Search logic
  const filteredNotes = notes.filter((note) => {
    const matchesFilter =
      filter === "all" || note.type?.toLowerCase() === filter.toLowerCase();

    const matchesSearch =
      note.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.description?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Filter Button component
  const FilterButton = ({ value, label, icon: Icon, color }) => (
    <button
      onClick={() => setFilter(value)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
        filter === value
          ? `${color} text-white shadow-md`
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {label}
    </button>
  );

  return (
    <>
      {/* Search Bar */}
      <div className="mb-6 max-w-2xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search notes by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="mb-8 flex flex-wrap gap-3">
        <FilterButton
          value="all"
          label="All Notes"
          icon={BookOpen}
          color="bg-blue-600"
        />
        <FilterButton value="free" label="Free" color="bg-green-600" />
        <FilterButton value="paid" label="Paid" color="bg-purple-600" />
      </div>

      {/* Notes List */}
      {filteredNotes.length === 0 ? (
        <p className="text-center text-gray-500 mt-6">No notes found.</p>
      ) : (
        <NoteCard filteredNotes={filteredNotes} />
      )}
    </>
  );
}

export default Subject;
