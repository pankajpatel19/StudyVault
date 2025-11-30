import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/api";

const AdminNoteDetails = () => {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isPurchased, setIsPurchased] = useState(false);

  // Fetch note
  const fetchNote = async () => {
    try {
      const res = await API.get(`/notes/${id}`);
      setNote(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load note details");
    } finally {
      setLoading(false);
    }
  };

  // Fetch user purchased notes
  const fetchUser = async () => {
    try {
      const { data } = await API.get("/user/userprofile", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (data.purchasedNotes) {
        const purchased = data.purchasedNotes.some((n) => {
          const noteId = n?._id || n?.note;
          // console.log(noteId);
          // handle both populated or plain ID
          return noteId?.toString() === id.toString();
        });
        setIsPurchased(purchased);
      } else {
        setIsPurchased(false);
      }
    } catch (err) {
      console.error(err);
      setIsPurchased(false);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchNote();
  }, [id]);

  if (loading) return <p className="text-center mt-6">Loading...</p>;
  if (error) return <p className="text-center mt-6 text-red-500">{error}</p>;
  if (!note) return <p className="text-center mt-6">Note not found</p>;

  // Fix PDF URL safely
  const pdfUrl =
    note.pdfUrl && note.pdfUrl.startsWith("http")
      ? note.pdfUrl
      : `https://res.cloudinary.com/drnmtm9uq/${note.pdfUrl || ""}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-8 md:py-12">
      <div className="container mx-auto max-w-4xl px-4">
        {/* Note Header */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-gray-100">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            {note.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 pb-6 border-b border-gray-200">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              📚 {note.subject}
            </span>
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${
                note.type === "free"
                  ? "bg-green-100 text-green-700"
                  : "bg-purple-100 text-purple-700"
              }`}
            >
              {note.type === "free" ? "✓ Free" : `💳 Paid - ₹${note.price}`}
            </span>
          </div>

          {note.description && (
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {note.description}
            </p>
          )}

          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            {note.author && (
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-700">By:</span>
                <span>{note.author}</span>
              </div>
            )}
            {note.createdAt && (
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-700">Published:</span>
                <span>
                  {new Date(note.createdAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Download Tip */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-blue-900">💡 Tip:</span>{" "}
            Download the PDF to study offline and annotate easily.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminNoteDetails;
