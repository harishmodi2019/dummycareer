"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // ✅ App Router
import { useAITeacher } from "@/hooks/useAITeacher";

const ThankYou = () => {
  const router = useRouter();

  const [sessionId, setSessionId] = useState(null);
  const resetInterview = useAITeacher((state) => state.resetInterview);
  const setSessionIdToZustand = useAITeacher((state) => state.setSessionId);

  useEffect(() => {
    const storedSessionId = localStorage.getItem("session_id");
    if (storedSessionId) {
      setSessionId(storedSessionId);
      setSessionIdToZustand(storedSessionId);  
    }
  }, []);

  const handleDownload = async () => {
    if (!sessionId) {
      alert("Session ID not found");
      return;
    }

    const fileUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/download-report/${sessionId}`;

    try {
      const response = await fetch(fileUrl);
      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "user-report.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      alert("Failed to download the report.");
      console.error(err);
    }
  };

  const handleGoHome = () => {
    resetInterview();         
    router.push("/");         
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg text-center space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Thank You!</h1>
        <p className="text-gray-600">
          We’ve successfully received your information. You can now download your report below.
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleDownload}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition duration-300"
            disabled={!sessionId}
          >
            Download Report
          </button>

          <button
            onClick={handleGoHome}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition duration-300"
          >
            Go To Home Page
          </button>
        </div>

        <p className="text-sm text-gray-400">
          Need help? Contact support@example.com
        </p>
      </div>
    </div>
  );
};

export default ThankYou;
