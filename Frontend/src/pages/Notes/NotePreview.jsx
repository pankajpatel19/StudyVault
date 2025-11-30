import { Download, Eye, AlertCircle } from "lucide-react";
import { useState } from "react";

const NotePreview = ({ pdfUrl }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleIframeError = () => {
    setError(true);
    setIsLoading(false);
  };

  return (
    <div className="mt-6">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Eye className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Preview</h3>
        </div>
      </div>

      {/* PDF Preview Container */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 mb-6">
        {/* Loading State */}
        {isLoading && (
          <div className="w-full h-[500px] flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="inline-block p-3 bg-blue-100 rounded-full mb-4">
                <Eye className="w-6 h-6 text-blue-600 animate-pulse" />
              </div>
              <p className="text-gray-600 font-medium">Loading PDF...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="w-full h-[500px] flex items-center justify-center bg-red-50">
            <div className="text-center">
              <div className="inline-block p-3 bg-red-100 rounded-full mb-4">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <p className="text-red-700 font-medium mb-2">
                Unable to load PDF preview
              </p>
              <p className="text-red-600 text-sm mb-4">
                You can still download the file using the button below
              </p>
            </div>
          </div>
        )}

        {/* PDF Iframe */}
        {!error && (
          <iframe
            src={pdfUrl}
            className={`w-full h-[500px] ${isLoading ? "hidden" : "block"}`}
            title="PDF Preview"
            onLoad={handleIframeLoad}
            onError={handleIframeError}
          ></iframe>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex-1"
        >
          <Download className="w-5 h-5" />
          Download PDF
        </a>
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-200"
        >
          <Eye className="w-5 h-5" />
          Open Full
        </a>
      </div>

      {/* Info Box */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-gray-700">
          <span className="font-semibold text-blue-900">💡 Tip:</span> Use the
          preview to browse the content before downloading. Click "Open Full" to
          view in full screen.
        </p>
      </div>
    </div>
  );
};

export default NotePreview;
