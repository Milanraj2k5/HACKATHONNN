// src/pages/Upload.jsx
import React, { useState } from "react";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
    setStatus("");
  };

  async function handleUpload(e) {
    e.preventDefault();

    if (!file) {
      setStatus("⚠ Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      setStatus("⏳ Uploading...");

      const res = await fetch("http://localhost:8000/api/media/upload", {
        method: "POST",
        headers: {
          Authorization: Bearer ${localStorage.getItem("token") || ""},
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        const mediaId = data.media_id || 1;
        setStatus(✅ Upload successful! Redirecting...);
        setTimeout(() => {
          window.location.href = /results/${mediaId};
        }, 1500);
      } else {
        setStatus("❌ Upload failed: " + (data.message || "Server error"));
      }
    } catch (err) {
      console.error("Upload error:", err);
      setStatus("❌ Network error. Could not reach server.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
          📤 Upload Media
        </h1>

        <form onSubmit={handleUpload} className="space-y-4">
          <input
            type="file"
            accept="image/,video/,audio/*"
            onChange={handleFileChange}
            className="w-full rounded-lg border border-gray-300 p-2 text-sm"
          />

          <button
            type="submit"
            disabled={uploading}
            className={`w-full rounded-lg py-2 font-semibold text-white ${
              uploading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {uploading ? "Uploading..." : "Upload & Analyze"}
          </button>
        </form>

        {file && (
          <p className="mt-3 text-sm text-gray-600">
            Selected: <strong>{file.name}</strong> (
            {(file.size / 1024 / 1024).toFixed(2)} MB)
          </p>
        )}

        {status && (
          <p className="mt-4 text-center text-sm text-gray-700">{status}</p>
        )}

        <div className="mt-6 text-center">
          <a href="/home" className="text-blue-600 hover:underline">
            ⬅ Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}