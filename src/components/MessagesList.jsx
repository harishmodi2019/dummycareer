// import { useAITeacher } from "@/hooks/useAITeacher";
// import { useEffect, useRef } from "react";

// export const MessagesList = () => {
//   const messages = useAITeacher((state) => state.messages);
//   const playMessage = useAITeacher((state) => state.playMessage);
//   const { currentMessage } = useAITeacher();
//   const english = useAITeacher((state) => state.english);
//   const furigana = useAITeacher((state) => state.furigana);
//   const classroom = useAITeacher((state) => state.classroom);

//   const container = useRef();

//   useEffect(() => {
//     container.current.scrollTo({
//       top: container.current.scrollHeight,
//       behavior: "smooth",
//     });
//   }, [messages.length]);

//   const renderEnglish = (englishText) => (
//     <>
//       {english && (
//         <p className="text-4xl inline-block px-2 rounded-sm font-bold bg-clip-text text-transparent bg-gradient-to-br from-blue-300/90 to-white/90">
//           {englishText}
//         </p>
//       )}
//     </>
//   );

//   const renderJapanese = (japanese) => (
//     <p className="text-white font-bold text-4xl mt-2 font-jp flex flex-wrap gap-1">
//       {japanese.map((word, i) => (
//         <span key={i} className="flex flex-col justify-end items-center">
//           {furigana && word.reading && (
//             <span className="text-2xl text-white/65">{word.reading}</span>
//           )}
//           {word.word}
//         </span>
//       ))}
//     </p>
//   );

//   return (
//     <div
//       className={`${
//         classroom === "default"
//           ? "w-[1288px] h-[676px]"
//           : "w-[2528px] h-[856px]"
//       } p-8 overflow-y-auto flex flex-col space-y-8 bg-transparent opacity-80`}
//       ref={container}
//     >
//       {messages.length === 0 && (
//         <div className="h-full w-full grid place-content-center text-center">
//           <h2 className="text-8xl from-neutral-50 text-white/90 italic">
//             Dataviv Technologies 
//             <br />
//             "Artificial Intelligence Research Company"
//           </h2>
//           <h2 className="text-8xl font-semibold text-red-600/90 italic">
//           AI Career counceller
//           </h2>
//         </div>
//       )}
//       {messages.map((message, i) => (
//         <div key={i}>
//           <div className="flex">
//             <div className="flex-grow">
//               <div className="flex items-center gap-3">
//                 <span
//                   className={`text-white/90 text-2xl font-bold uppercase px-3 py-1 rounded-full  ${
//                     message.speech === "formal"
//                       ? "bg-indigo-600"
//                       : "bg-teal-600"
//                   }`}
//                 >
//                   {message.speech}
//                 </span>
//                 {renderEnglish(message.answer.english)}
//               </div>

//               {renderJapanese(message.answer.japanese)}
//             </div>
//             {currentMessage === message ? (
//               <button
//                 className="text-white/65"
//                 onClick={() => stopMessage(message)}
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   strokeWidth={1.5}
//                   stroke="currentColor"
//                   className="w-16 h-16"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
//                   />
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.564A.562.562 0 0 1 9 14.437V9.564Z"
//                   />
//                 </svg>
//               </button>
//             ) : (
//               <button
//                 className="text-white/65"
//                 onClick={() => playMessage(message)}
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   strokeWidth={1.5}
//                   stroke="currentColor"
//                   className="w-16 h-16"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
//                   />
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z"
//                   />
//                 </svg>
//               </button>
//             )}
//           </div>
//           <div className="p-5 mt-5  bg-gradient-to-br from-pink-200/20 to-pink-500/20 rounded-xl">
//             <span className="pr-4 italic bg-clip-text text-transparent bg-gradient-to-b from-white/90 to-white/70 text-3xl font-bold uppercase inline-block">
//               Grammar Breakdown
//             </span>
//             {message.answer.grammarBreakdown.map((grammar, i) => (
//               <div key={i} className="mt-3">
//                 {message.answer.grammarBreakdown.length > 1 && (
//                   <>
//                     {renderEnglish(grammar.english)}
//                     {renderJapanese(grammar.japanese)}
//                   </>
//                 )}

//                 <div className="mt-3 flex flex-wrap gap-3 items-end">
//                   {grammar.chunks.map((chunk, i) => (
//                     <div key={i} className="p-2 bg-black/30 rounded-md">
//                       <p className="text-white/90 text-4xl font-jp">
//                         {renderJapanese(chunk.japanese)}
//                       </p>
//                       <p className="text-pink-300/90 text-2xl">
//                         {chunk.meaning}
//                       </p>
//                       <p className="text-blue-400/90 text-2xl">
//                         {chunk.grammar}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

"use client";
import {useRouter} from "next/navigation";

import { useAITeacher } from "@/hooks/useAITeacher";
import { FaWindows } from "react-icons/fa";

export const MessagesList = () => {
  const messages = useAITeacher((state) => state.messages);
  const playMessage = useAITeacher((state) => state.playMessage);
  const stopMessage = useAITeacher((state) => state.stopMessage);
  const { currentMessage } = useAITeacher();
  const sendFollowUpRequest = useAITeacher((state)=>state.sendFollowUpRequest);
  const interviewFollowUpRequested =useAITeacher((state)=>state.interviewFollowUpRequested);
  const classroom = useAITeacher((state) => state.classroom);
  const loading = useAITeacher((state) => state.loading);

  const questionMessages = messages.filter(msg => msg.type === "question");
  const latestQuestion = questionMessages.length > 0 ? questionMessages[questionMessages.length - 1] : null;
  const errorMessage = messages.filter(msg=>msg.type==='error');
  const latestError = errorMessage.length>0?errorMessage[errorMessage.length-1]:null;
  const completedMessage =messages.filter(msg=>msg.type ==="completed");
  const latestCompleted =completedMessage>0?completedMessage[completedMessage.length-1]:null;

  console.log("errorMessage",errorMessage)

 
 


  
  const showWelcomeScreen = !latestQuestion && !loading;
 

  return (
    <div
      className={`${
        classroom === "default"
          ? "w-[1288px] h-[676px]"
          : "w-[2528px] h-[856px]"
      } p-8 flex items-center justify-center bg-transparent`}
    >
      {showWelcomeScreen ? (
        
        <div className="text-center">
      
          
          <h2 className="text-6xl text-white/90 font-bold mb-4">
            Dataviv Technologies 
          </h2>
          <h3 className="text-4xl text-white/70 italic mb-8">
            "Artificial Intelligence Research Company"
          </h3>
          <h2 className="text-7xl font-bold text-emerald-400/90 italic mb-8">
            AI Career Counselor
          </h2>
          <p className="text-2xl text-white/60 mt-6 mb-8">
            Ready to explore your future career path?
          </p>
          
      
          <div className="mt-8 p-6 bg-gradient-to-r from-emerald-600/20 to-blue-600/20 rounded-lg border border-emerald-400/30">
            <p className="text-xl text-emerald-300/90 font-medium">
              Start by telling me about yourself or asking a question
            </p>
            <p className="text-lg text-white/60 mt-2">
              I'll guide you through personalized career counseling
            </p>
          </div>
        </div>
      ) : loading && !latestQuestion ? (
       
        <div className="text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
              <span className="text-white text-4xl font-bold">DT</span>
            </div>
          </div>
          
          <h2 className="text-5xl text-white/90 font-bold mb-4">
            Preparing Your Interview...
          </h2>
          
          <div className="flex items-center justify-center gap-3 text-emerald-400/90 mt-8">
            <div className="w-4 h-4 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-xl font-medium">Processing your information...</span>
            <div className="flex gap-1">
              <div className="w-1 h-4 bg-emerald-400 rounded animate-pulse"></div>
              <div className="w-1 h-6 bg-emerald-400 rounded animate-pulse delay-150"></div>
              <div className="w-1 h-5 bg-emerald-400 rounded animate-pulse delay-300"></div>
            </div>
          </div>
        </div>
      ) :latestError? (
  <div className="text-center p-10 bg-red-900/20 rounded-xl shadow-xl max-w-3xl">
    
    <p className="text-white text-4xl md:text-5xl font-semibold leading-relaxed tracking-wide">{latestError.question}</p>
  </div>
) : latestCompleted ? (
  <div className="text-center p-10 bg-blue-900/20 rounded-xl shadow-xl max-w-3xl">
    <p className="text-white text-4xl md:text-5xl font-semibold leading-relaxed tracking-wide">
      {latestCompleted.question}
    </p>
    {currentMessage === latestCompleted ? (
      <button
        className="mt-6 text-red-400/90 hover:text-red-300 transition-colors p-2 rounded-full hover:bg-red-900/20"
        onClick={() => stopMessage()}
        title="Stop Audio"
      >
        Stop
      </button>
    ) : (
      <button
        className="mt-6 text-emerald-400/90 hover:text-emerald-300 transition-colors p-2 rounded-full hover:bg-emerald-900/20"
        onClick={() => playMessage(latestCompleted)}
        title="Play Audio"
      >
        Play
      </button>
    )}
  </div>
) : latestQuestion ? (
        
        <div className="w-full max-w-5xl">
          <div className="bg-gradient-to-br from-slate-800/95 to-slate-900/95 border-4 border-amber-600/60 rounded-lg p-8 shadow-2xl">
            
        
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <span className="bg-emerald-600/90 text-white px-6 py-3 rounded-full text-2xl font-bold shadow-lg">
                  Question {latestQuestion.questionNumber}
                </span>
                <span className="text-amber-300/90 text-xl font-medium">
                  ({latestQuestion.questionNumber} of {latestQuestion.totalQuestions})
                </span>
              </div>
               
              {currentMessage === latestQuestion ? (
                <button
                  className="text-red-400/90 hover:text-red-300 transition-colors p-2 rounded-full hover:bg-red-900/20"
                  onClick={() => stopMessage()}
                  title="Stop Audio"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-14 h-14"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.564A.562.562 0 0 1 9 14.437V9.564Z"
                    />
                  </svg>
                </button>
              ) : (
                <button
                  className="text-emerald-400/90 hover:text-emerald-300 transition-colors p-2 rounded-full hover:bg-emerald-900/20"
                  onClick={() => playMessage(latestQuestion)}
                  title="Play Audio"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-14 h-14"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z"
                    />
                  </svg>
                </button>
              )}
            </div>
            
        
            <div className="relative text-center py-8">
              <p className="text-white text-4xl md:text-5xl font-semibold leading-relaxed tracking-wide">
                {latestQuestion.question}
              </p>


              
             
              <div className="absolute inset-0 pointer-events-none">
                <div className="w-3 h-3 bg-white/20 rounded-full absolute top-4 right-8 animate-pulse"></div>
                <div className="w-2 h-2 bg-white/15 rounded-full absolute bottom-6 left-12 animate-pulse delay-300"></div>
                <div className="w-1 h-1 bg-white/10 rounded-full absolute top-1/2 left-4 animate-pulse delay-700"></div>
              </div>
            </div>
            
           
            <div className="mt-8 w-full bg-slate-700/60 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-blue-500 h-3 rounded-full transition-all duration-1000 shadow-lg"
                style={{ width: `${(latestQuestion.questionNumber / latestQuestion.totalQuestions) * 100}%` }}
              ></div>
            </div>
            
          
            <div className="mt-4 text-center">
              <span className="text-white/70 text-lg">
                Interview Progress: {Math.round((latestQuestion.questionNumber / latestQuestion.totalQuestions) * 100)}%
              </span>
            </div>
            {/* {latestQuestion.questionNumber === latestQuestion.totalQuestions && (
  <div className="mt-10 flex justify-center gap-6">
  
    <button
      onClick={() => {
   
       sendFollowUpRequest();
      }}
      className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition"
    >
      Ask Further
    </button>

 
    <button
      onClick={() => {
        window.location.href = "/thankyou";

      }}
      className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition"
    >
      Move Forward
    </button>
  </div>
)} */}

          </div>
          
   
          {currentMessage === latestQuestion && (
            <div className="mt-6 flex items-center justify-center gap-3 text-emerald-400/90">
              <div className="w-4 h-4 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-xl font-medium">Now Playing...</span>
              <div className="flex gap-1">
                <div className="w-1 h-4 bg-emerald-400 rounded animate-pulse"></div>
                <div className="w-1 h-6 bg-emerald-400 rounded animate-pulse delay-150"></div>
                <div className="w-1 h-5 bg-emerald-400 rounded animate-pulse delay-300"></div>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};