"use client";

import React, { useState } from "react";
import UserDetailsForm from "./UserDetailsForm";
import { useAITeacher } from "@/hooks/useAITeacher";

const InterviewModel = ({ onSubmit }) => {
  const [step, setStep] = useState("start");
  const [loading, setLoading] = useState(false);
  const setSessionId = useAITeacher((state) => state.setSessionId);

  const handleStartInterview = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/create-session`,
        {
          method: "POST",
        }
      );

      const data = await response.json();
      console.log("data", data);
      localStorage.setItem("session_id", data.session_id);
      setSessionId(data.session_id);
      setStep("form");
    } catch (err) {
      console.error("Session creation failed", err);
      alert("Failed to start interview.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[500px] max-w-full">
        {step === "start" && (
          <>
            <h2 className="text-2xl font-bold text-center mb-6">
              Start Interview
            </h2>
            <button
              onClick={handleStartInterview}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              disabled={loading}
            >
              {loading ? "Starting..." : "Start Interview"}
            </button>
          </>
        )}

        {step === "form" && <UserDetailsForm onSuccess={onSubmit} />}
      </div>
    </div>
  );
};

export default InterviewModel;
