import { useEffect, useState } from "react";
import API from "../../api/api";
import { Loader, FileText, Download } from "lucide-react";
import { Link } from "react-router-dom";

const MyPurchases = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPurchases = async () => {
    try {
      const { data } = await API.get("/user/purchases", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setNotes(data);
    } catch (error) {
      console.error("Error fetching purchases:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPurchases();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="w-8 h-8 text-purple-600 animate-spin" />
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-700 mb-8 flex items-center gap-2">
          <FileText className="w-8 h-8" /> My Purchased Notes
        </h1>

        {notes.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-lg">
            You haven’t purchased any notes yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <div
                key={note._id}
                className="bg-white shadow-md rounded-xl p-5 border hover:shadow-lg transition"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {note.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {note.description || "No description available"}
                </p>

                <div className="flex justify-between items-center">
                  <Link
                    to={`/notes/${note._id}`}
                    className="text-purple-600 font-medium hover:underline"
                  >
                    View
                  </Link>

                  <a
                    href={note.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 bg-purple-600 text-white px-3 py-2 rounded-md hover:bg-purple-700"
                  >
                    <Download className="w-4 h-4" /> Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPurchases;
