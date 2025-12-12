/* ———————————— IMPROVED RESUME UPLOAD SCREEN ———————————— */

import React, { useState } from 'react';
import {
  Upload,
  FileText,
  CheckCircle,
  X,
  Eye,
  Download,
  Share2,
  Mail,
  Sparkles,
} from 'lucide-react';

export default function ResumeUpload() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [viewing, setViewing] = useState(false);
  const [fileUrl, setFileUrl] = useState(null);
  const [showShare, setShowShare] = useState(false);
  const [shareEmail, setShareEmail] = useState('');

  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ];

  /* ———————————— FILE DRAG EVENTS ———————————— */

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(
      e.type === 'dragenter' || e.type === 'dragover'
    );
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  /* ———————————— FILE SELECTION ———————————— */

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (selectedFile) => {
    if (!allowedTypes.includes(selectedFile.type)) {
      alert('Please upload a valid PDF or Word document.');
      return;
    }

    setFile(selectedFile);
    setFileUrl(URL.createObjectURL(selectedFile));

    simulateUpload();
  };

  /* ———————————— SIMULATED UPLOAD ———————————— */

  const simulateUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setUploaded(true);
    }, 1800);
  };

  /* ———————————— RESET FILE ———————————— */

  const removeFile = () => {
    if (fileUrl) URL.revokeObjectURL(fileUrl);

    setFile(null);
    setFileUrl(null);
    setUploaded(false);
    setUploading(false);
    setViewing(false);
    setShowShare(false);
  };

  /* ———————————— VIEW / DOWNLOAD / SHARE ———————————— */

  const viewResume = () => setViewing(true);
  const closeViewer = () => setViewing(false);

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = file.name;
    link.click();
  };

  const toggleShare = () => setShowShare(!showShare);

  const sendEmail = () => {
    if (!shareEmail.trim()) return;
    alert(`Resume sent to: ${shareEmail}`);
    setShareEmail('');
    setShowShare(false);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Shareable link copied!');
  };

  /* ———————————— UI ———————————— */

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-2xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-2xl relative z-10">

        {/* Heading */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-3">
            <Sparkles className="w-8 h-8 text-cyan-400 animate-pulse" />
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              Upload Your Resume
            </h1>
            <Sparkles className="w-8 h-8 text-pink-400 animate-pulse" />
          </div>
          <p className="text-cyan-300">PDF or Word documents • Max size 10MB</p>
        </div>

        {/* Upload Section */}
        <div className="bg-gray-900/80 backdrop-blur-xl border-2 border-cyan-500 shadow-xl rounded-2xl p-8">

          {/* ———————————— NO FILE ———————————— */}
          {!file && (
            <div
              className={`border-3 border-dashed rounded-xl p-12 text-center transition-all ${
                dragActive
                  ? 'border-pink-500 bg-pink-500/10 shadow-pink-500/40'
                  : 'border-cyan-500 hover:border-pink-500'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="w-16 h-16 mx-auto mb-4 text-cyan-400 animate-pulse" />
              <h3 className="text-xl text-cyan-300 font-semibold mb-2">
                Drag and drop your resume
              </h3>
              <p className="text-cyan-300 mb-6">or</p>

              <label>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx"
                  onChange={handleChange}
                />
                <span className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg shadow-md cursor-pointer">
                  Browse Files
                </span>
              </label>
            </div>
          )}

          {/* ———————————— FILE SELECTED ———————————— */}
          {file && (
            <>
              {/* File Card */}
              <div className="flex justify-between items-center p-4 border border-cyan-500/40 rounded-lg bg-cyan-500/5 mb-4">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-cyan-400" />
                  <div>
                    <p className="text-white font-medium">{file.name}</p>
                    <p className="text-cyan-300 text-sm">
                      {(file.size / 1024 / 1024).toFixed(2)} MB •{' '}
                      {file.type.includes('pdf') ? 'PDF' : 'Word Document'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={removeFile}
                  className="hover:bg-red-500/20 p-2 rounded-full"
                >
                  <X className="text-red-400 w-5 h-5" />
                </button>
              </div>

              {/* Uploading Bar */}
              {uploading && (
                <div className="mb-4">
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-400 to-pink-500 animate-pulse w-3/4"></div>
                  </div>
                  <p className="text-center text-cyan-300 text-sm mt-2">
                    Uploading and analyzing...
                  </p>
                </div>
              )}

              {/* Uploaded Success */}
              {uploaded && !uploading && (
                <>
                  <div className="flex justify-center items-center gap-2 text-pink-400 font-medium py-3">
                    <CheckCircle className="w-6 h-6" />
                    Upload successful!
                  </div>

                  {/* Buttons */}
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <button
                      onClick={viewResume}
                      className="py-3 bg-purple-600 text-white rounded-lg hover:scale-105 transition flex items-center justify-center gap-2"
                    >
                      <Eye className="w-5 h-5" /> View
                    </button>

                    <button
                      onClick={downloadResume}
                      className="py-3 bg-cyan-600 text-white rounded-lg hover:scale-105 transition flex items-center justify-center gap-2"
                    >
                      <Download className="w-5 h-5" /> Download
                    </button>

                    <button
                      onClick={toggleShare}
                      className="py-3 bg-pink-600 text-white rounded-lg hover:scale-105 transition flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-5 h-5" /> Share
                    </button>
                  </div>

                  {/* Share Box */}
                  {showShare && (
                    <div className="border border-pink-500/40 bg-pink-500/10 p-4 rounded-xl animate-fadeIn space-y-3">
                      <h3 className="text-pink-400 flex items-center gap-2">
                        <Share2 className="w-4 h-4" /> Share your resume
                      </h3>

                      <div className="flex gap-2">
                        <input
                          type="email"
                          value={shareEmail}
                          placeholder="Email address"
                          onChange={(e) => setShareEmail(e.target.value)}
                          className="flex-1 px-4 py-2 bg-gray-800 rounded-lg text-white border border-cyan-500/30"
                        />
                        <button
                          onClick={sendEmail}
                          className="px-4 bg-purple-600 text-white rounded-lg"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={copyLink}
                        className="w-full py-2 border border-cyan-500/40 text-cyan-400 rounded-lg"
                      >
                        Copy Link
                      </button>
                    </div>
                  )}
                </>
              )}

              {/* Submit Application */}
              <button
                disabled={!uploaded || uploading}
                onClick={() => alert('Application submitted!')}
                className={`w-full py-4 mt-3 rounded-lg transition ${
                  !uploaded || uploading
                    ? 'bg-white/10 text-white/40 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-pink-500 text-white shadow-md hover:scale-105'
                }`}
              >
                {uploading ? 'Processing...' : 'Submit Application'}
              </button>
            </>
          )}
        </div>
      </div>

      {/* PDF Viewer Modal */}
      {viewing && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-5xl bg-gray-900 border border-cyan-500 rounded-2xl shadow-xl flex flex-col overflow-hidden animate-fadeIn">

            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-cyan-600/20 to-purple-600/20 border-b border-cyan-500/40">
              <h2 className="text-cyan-400 font-semibold flex items-center gap-2">
                <Eye className="w-5 h-5" /> Resume Preview
              </h2>

              <div className="flex gap-2">
                <button
                  onClick={downloadResume}
                  className="px-4 py-2 bg-cyan-600 text-white rounded-lg"
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  onClick={closeViewer}
                  className="p-2 text-pink-400 hover:bg-pink-500/20 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 p-4 overflow-auto">
              {file.type === 'application/pdf' ? (
                <iframe
                  src={fileUrl}
                  className="w-full h-full rounded-lg bg-white border border-cyan-500/40"
                ></iframe>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-cyan-300">
                  <FileText className="w-16 h-16 mb-4 text-cyan-400" />
                  <p className="text-lg">Preview not available</p>
                  <p className="text-gray-400 text-sm">Download to view</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
