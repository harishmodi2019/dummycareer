// import { useState, useEffect } from "react";
// import { useAITeacher } from "@/hooks/useAITeacher";
// import { FaMicrophone, FaMicrophoneAlt } from "react-icons/fa";
// import SpeechRecognition, {
//   useSpeechRecognition,
// } from "react-speech-recognition";

// export const TypingBox = () => {
//   const [question, setQuestion] = useState("");
//   const { askAI, loading, isConnected, initWebSocket } = useAITeacher();

//   const {
//     transcript,
//     listening,
//     resetTranscript,
//     browserSupportsSpeechRecognition,
//   } = useSpeechRecognition();

//   const inactivityTimerRef =useRef<NodeJS.Timeout|null>(null);
//   const lastTranscriptRef=useRef("");

//   // Initialize WebSocket connection
//   useEffect(() => {
//     initWebSocket();
//     return () => {
//       const { ws } = useAITeacher.getState();
//       if (ws) {
//         ws.onclose = null;
//         ws.close();
//       }
//     };
//   }, [initWebSocket]);

//   // Update question as user speaks
//   useEffect(() => {
//     if(!listening) return;
//     setQuestion(transcript);
//     if(transcript !==lastTranscriptRef.current){
//       lastTranscriptRef.current=transcript;
    

//     if(inactivityTimerRef.current){
//       lastTranscriptRef.current=transcript;
//     }
//     inactivityTimerRef.current =setTimeout(() =>{
//       if(transcript).trim()){
//         handleSubmit();
//         SpeechRecognition.stopListening();
//       }
//     }
//   },5000);
// }

//   //   if (listening) {
//   //     setQuestion(transcript);
//   //   }
//   // }, [transcript, listening]);

//   const toggleListening = () => {
//     if (!browserSupportsSpeechRecognition) {
//       alert("Speech recognition is not supported in this browser.");
//       return;
//     }

//     if (listening) {
//       SpeechRecognition.stopListening();
//     } else {
//       resetTranscript();
//       SpeechRecognition.startListening({ continuous: true, interimResults: true });
//     }
//   };

//   const handleSubmit = () => {
//     if (question.trim() && isConnected && !loading) {
//       askAI(question);
//       setQuestion("");
//       resetTranscript();
//     }
//   };

//   return (
//     <div className="z-10 max-w-[600px] flex space-y-6 flex-col bg-gradient-to-tr from-slate-300/30 via-gray-400/30 to-slate-600-400/30 p-4 backdrop-blur-md rounded-xl border-slate-100/30 border">
//       <div>
//         <h2 className="text-white font-bold text-xl">your career quest</h2>
//         <p className="text-white/65">
//           {!isConnected ? "(Connecting...)" : loading ? "(Processing...)" : listening ? "(Listening...)" : "Ready to chat"}
//         </p>
//       </div>

//       <div className="gap-3 flex items-center">
//         <input
//           className="focus:outline focus:outline-white/80 flex-grow bg-slate-800/60 p-2 px-4 rounded-full text-white placeholder:text-white/50 shadow-inner shadow-slate-900/60"
//           placeholder="Type or speak your question..."
//           value={question}
//           onChange={(e) => setQuestion(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
//           disabled={!isConnected || loading}
//         />

//         {/* Mic Button */}
//         <button
//           onClick={toggleListening}
//           className={`text-white text-xl p-2 rounded-full transition-colors ${
//             listening ? "bg-green-600 animate-pulse" : "bg-slate-100/20 hover:bg-slate-100/30"
//           }`}
//           title={listening ? "Listening..." : "Start voice input"}
//         >
//           {listening ? <FaMicrophone /> : <FaMicrophoneAlt />}
//         </button>

//         {/* Submit Button */}
//         <button
//           className="bg-slate-100/20 p-2 px-6 rounded-full text-white hover:bg-slate-100/30 transition-colors disabled:opacity-50"
//           onClick={handleSubmit}
//           disabled={!isConnected || loading || !question.trim()}
//         >
//           {loading ? "Sending..." : "Ask"}
//         </button>
//       </div>
//     </div>
//   );
// };

import { useState, useEffect, useRef } from "react";
import { useAITeacher } from "@/hooks/useAITeacher";
import { FaMicrophone, FaMicrophoneAlt } from "react-icons/fa";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

export const TypingBox = () => {
  const [question, setQuestion] = useState("");
  const [prevTranscript, setPrevTranscript] = useState("");
  const inactivityTimerRef = useRef(null);

  const { askAI, loading, isConnected, initWebSocket } = useAITeacher();

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  
  useEffect(() => {
    initWebSocket();
    return () => {
      const { ws } = useAITeacher.getState();
      if (ws) {
        ws.onclose = null;
        ws.close();
      }
    };
  }, [initWebSocket]);


  // useEffect(() => {
  //   if (!listening) return;

  //   setQuestion(transcript);

    
  //   if (transcript && transcript !== prevTranscript) {
  //     setPrevTranscript(transcript);

     
  //     if (inactivityTimerRef.current) {
  //       clearTimeout(inactivityTimerRef.current);
  //     }

      
  //     inactivityTimerRef.current = setTimeout(() => {
  //       if (transcript.trim()) {
  //         handleSubmit(); 
  //       }
  //       SpeechRecognition.stopListening(); 
  //     }, 5000); 
  //   }
  // }, [transcript, listening]);

  useEffect(() =>{
    if(!listening) return;
    if(transcript !==prevTranscript){
      setPrevTranscript(transcript);
      setQuestion(transcript);
    }

    if(inactivityTimerRef.current){
      clearTimeout(inactivityTimerRef.current);
    }
    inactivityTimerRef.current= setTimeout(() =>{
      if(transcript.trim()){
        handleSubmit();
      }
    },3000);
  },[transcript,listening])

  const toggleListening = () => {
    if (!browserSupportsSpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      setPrevTranscript("");
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true, interimResults: true });
    }
  };

  // const handleSubmit = () => {
  //   if (question.trim() && isConnected && !loading) {
  //     askAI(question);
  //     setQuestion("");
  //     resetTranscript();
  //     setPrevTranscript("");
      

        
  //   }
  // };

 
  

  const handleSubmit = () =>{
    const typedInput =question.trim();
    const spokenInput = transcript.trim();
    const inputToSend =listening?spokenInput:typedInput;
    if(inputToSend && isConnected &&!loading){
      askAI(inputToSend);
      setQuestion("");
      resetTranscript();
      setPrevTranscript("");
    }
  }

  return (
    <div className="z-10  justify-center   sm:max-w-[600px] flex space-y-6 flex-col bg-gradient-to-tr from-slate-300/30 via-gray-400/30 to-slate-600-400/30 p-4 backdrop-blur-md rounded-xl border-slate-100/30 border">
      <div>
        <h2 className="text-white font-bold  text-xl">your career quest</h2>
        <p className="text-white/65">
          {!isConnected
            ? "(Connecting...)"
            : loading
            ? "(Processing...)"
            : listening
            ? "(Listening...)"
            : "Ready to chat"}
        </p>
      </div>

      <div className="gap-3 flex items-center ">
        <input
          className="focus:outline focus:outline-white/80 flex-grow bg-slate-800/60 p-4 rounded-full text-white placeholder:text-white/50 shadow-inner shadow-slate-900/60  text-base"
          placeholder="Type or speak your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          disabled={!isConnected || loading}
        />

     
        <button
          onClick={toggleListening}
          className={`text-white text-xl p-2 rounded-full transition-colors ${
            listening ? "bg-green-600 animate-pulse" : "bg-slate-100/20 hover:bg-slate-100/30"
          }`}
          title={listening ? "Listening..." : "Start voice input"}
        >
          {listening ? <FaMicrophone /> : <FaMicrophoneAlt />}
        </button>

      
        <button
          className="bg-slate-100/20 px-6 rounded-full  text-white hover:bg-slate-100/30 transition-colors disabled:opacity-50 "
          onClick={handleSubmit}
          disabled={!isConnected || loading || !question.trim()}
        >
          {loading ? "Sending..." : "Ask"}
        </button>
      </div>
    </div>
  );
};
