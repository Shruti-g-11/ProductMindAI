import React, { useRef, useState } from "react";
import { Upload, FileText, Image, Music } from "lucide-react";

export default function UploadPage() {
  const fileInput = useRef(null);

  const [selectedFile, setSelectedFile] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysisDone, setAnalysisDone] = useState(false);

  const openFilePicker = () => {
    fileInput.current.click();
  };

  const handleFile = (e) => {
    const files = e.target.files;

    if (!files.length) return;

    setSelectedFile(files[0].name);
    setAnalysisDone(false);
    setLoading(true);

    // Fake AI analysis
    setTimeout(() => {
      setLoading(false);
      setAnalysisDone(true);
    }, 3000);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">
        Upload Content
      </h1>

      <p className="text-gray-600 mb-8">
        Upload interviews, surveys, support tickets and customer feedback.
      </p>

      <div
        onClick={openFilePicker}
        className="border-2 border-dashed rounded-xl p-16 text-center cursor-pointer hover:bg-gray-50 transition"
      >
        <Upload size={50} className="mx-auto text-blue-600 mb-4"/>

        <h2 className="text-xl font-semibold">
          Click here to upload
        </h2>

        <p className="text-gray-500 mt-2">
          PDF • DOCX • TXT • CSV • XLSX • MP3
        </p>
      </div>

      <input
        type="file"
        ref={fileInput}
        hidden
        onChange={handleFile}
      />

      {selectedFile && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="font-semibold text-blue-800">
            📄 Uploaded File
          </p>

          <p>{selectedFile}</p>
        </div>
      )}

      {loading && (
        <div className="mt-6 bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold mb-4">
            🧠 ProductMind AI is analyzing...
          </h2>

          <p className="mb-2">✅ Reading document...</p>
          <p className="mb-2">✅ Extracting customer feedback...</p>
          <p className="mb-2">✅ Detecting sentiment...</p>
          <p className="mb-2">✅ Identifying pain points...</p>
          <p className="mb-2">✅ Generating roadmap...</p>

          <div className="w-full bg-gray-200 rounded-full h-3 mt-5">
            <div
              className="bg-blue-600 h-3 rounded-full animate-pulse"
              style={{ width: "100%" }}
            ></div>
          </div>
        </div>
      )}

      {analysisDone && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3">
              🔥 Top Pain Points
            </h2>

            <ul className="list-disc ml-5 space-y-2">
              <li>Search results are inaccurate</li>
              <li>Checkout has too many steps</li>
              <li>Too many promotional notifications</li>
              <li>Confusing onboarding experience</li>
            </ul>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3">
              💡 Feature Requests
            </h2>

            <ul className="list-disc ml-5 space-y-2">
              <li>AI-powered Search</li>
              <li>Dark Mode</li>
              <li>One-click Checkout</li>
              <li>Personalized Recommendations</li>
            </ul>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3">
              😊 Sentiment Analysis
            </h2>

            <p>Positive: <strong>25%</strong></p>
            <p>Neutral: <strong>20%</strong></p>
            <p>Negative: <strong>55%</strong></p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3">
              ⭐ Opportunity Score
            </h2>

            <p className="text-5xl font-bold text-blue-600">
              91
            </p>

            <p className="mt-2 text-gray-500">
              High Product Improvement Opportunity
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-6 md:col-span-2">
            <h2 className="text-xl font-bold mb-3">
              🛣 Recommended Product Roadmap
            </h2>

            <ol className="list-decimal ml-6 space-y-2">
              <li>Improve Search Relevance</li>
              <li>Launch One-click Checkout</li>
              <li>Introduce Dark Mode</li>
              <li>Build AI Personalized Recommendations</li>
            </ol>
          </div>

        </div>
      )}

      <div className="grid grid-cols-3 gap-5 mt-10">

        <div className="bg-white rounded-xl shadow p-6">
          <FileText/>
          <h3 className="font-semibold mt-3">Documents</h3>
          <p className="text-sm text-gray-500">
            PDF DOCX TXT
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <Image/>
          <h3 className="font-semibold mt-3">Data</h3>
          <p className="text-sm text-gray-500">
            CSV XLSX
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <Music/>
          <h3 className="font-semibold mt-3">Audio</h3>
          <p className="text-sm text-gray-500">
            MP3 WAV
          </p>
        </div>

      </div>
    </div>
  );
}