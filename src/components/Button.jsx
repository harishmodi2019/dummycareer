"use client";

import { useAITeacher } from "@/hooks/useAITeacher";
const Button = () => {
    const sendFollowUpRequest = useAITeacher((state)=>state.sendFollowUpRequest);
    return (
  <div className="justify-center flex gap-4">
  
    <button
      onClick={() => {
   
       sendFollowUpRequest();
      }}
      className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 px-4 rounded-[20px] shadow-lg transition"
    >
      Ask Further
    </button>

 
    <button
      onClick={() => {
        window.location.href = "/thankyou";

      }}
      className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-4 rounded-[20px] shadow-lg transition"
    >
      Move Forward
    </button>
  </div>
)}
export default Button;
