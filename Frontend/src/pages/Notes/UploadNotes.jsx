import { useState } from "react";
import API from "../../api/api";
import {
  Upload,
  CheckCircle,
  AlertCircle,
  FileText,
  IndianRupee,
} from "lucide-react";

const UploadNotes = () => {
  const [form, setForm] = useState({
    title: "",
    subject: "",
    subTopic: "",
    type: "free", // free or paid
    price: "",
  });
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!file) {
      setError("Please select a PDF file");
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("subject", form.subject);
      formData.append("subTopic", form.subTopic);
      formData.append("type", form.type);
      formData.append("price", form.type === "paid" ? form.price : 0);
      formData.append("pdf", file);
      console.log(formData);

      const token = localStorage.getItem("token");
      const res = await API.post("/notes/upload", formData);
      console.log(res.data);

      // , {
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //     "Content-Type": "multipart/form-data",
      //   },
      // }

      setSuccess("Note uploaded successfully!");
      setError("");
      setForm({ title: "", subject: "", type: "free", price: "" });
      setFile(null);

      setTimeout(() => setSuccess(""), 5000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Upload failed");
      setSuccess("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Upload className="w-7 h-7 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Upload Note
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Share your knowledge with the community. Upload your study
            materials.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          {/* Success Message */}
          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3 animate-in fade-in">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-green-700 font-semibold">Success!</p>
                <p className="text-sm text-green-600">{success}</p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-700 font-semibold">Error</p>
                <p className="text-sm text-red-600">{error}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Main Subject & Subtopics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Main Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Main Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="e.g., Physics, Biology, History"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  required
                />
              </div>

              {/* Subtopics */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subtopics
                </label>
                <input
                  type="text"
                  name="subTopic"
                  placeholder="e.g., Thermodynamics, Optics, Motion"
                  value={form.subTopic}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Note Title
              </label>
              <input
                type="text"
                name="title"
                placeholder="e.g., Biology Chapter 5 - Photosynthesis"
                value={form.title}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                required
              />
            </div>

            {/* Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Note Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="relative">
                  <input
                    type="radio"
                    name="type"
                    value="free"
                    checked={form.type === "free"}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      form.type === "free"
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <p className="font-semibold text-gray-900">Free</p>
                    <p className="text-sm text-gray-600">
                      Available to everyone
                    </p>
                  </div>
                </label>
                <label className="relative">
                  <input
                    type="radio"
                    name="type"
                    value="paid"
                    checked={form.type === "paid"}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      form.type === "paid"
                        ? "border-purple-500 bg-purple-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <p className="font-semibold text-gray-900">Paid</p>
                    <p className="text-sm text-gray-600">Set your own price</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Price Input (Conditional) */}
            {form.type === "paid" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (₹)
                </label>
                <div className="relative">
                  <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    name="price"
                    placeholder="Enter price in rupees"
                    value={form.price}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    min="0"
                    step="1"
                    required
                  />
                </div>
              </div>
            )}

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PDF File
              </label>
              <label className="relative block w-full p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer group">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="sr-only"
                  required
                />
                <div className="flex flex-col items-center justify-center gap-2">
                  <FileText className="w-10 h-10 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  {file ? (
                    <>
                      <p className="font-semibold text-gray-900">{file.name}</p>
                      <p className="text-sm text-gray-600">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-gray-900">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-sm text-gray-600">PDF files only</p>
                    </>
                  )}
                </div>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  Upload Note
                </>
              )}
            </button>
          </form>

          {/* Info Box */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">📋 Requirements:</span> Upload a
              PDF file with clear content. Ensure it follows community
              guidelines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadNotes;
