import { create } from "zustand";

import { v4 as uuidv4 } from "uuid";

export const teachers = ["Jenny", "Guy"];

function getOrCreateSessionId() {
    let session_id = localStorage.getItem("session_id");
   if (!session_id) {
     session_id = uuidv4();
    localStorage.setItem("session_id", session_id);
   }
  return session_id;
}




export const useAITeacher = create((set, get) => ({
  messages: [],
  currentMessage: null,
  teacher: teachers[0],
  classroom: "default",
  loading: false,
  isConnected: false,
  ws: null,
  reconnectAttempts: 0,
  maxReconnectAttempts: 5,
  session_id: null,
currentVisemeId: null,
 interviewStarted: false,
  interviewCompleted: false,
  waitingForFirstQuestion: false,
  interviewFollowUpRequested:false,
  hasUserInteracted: false,
  setSessionId: (id) => set({ session_id: id }),
  setInterviewCompleted:() =>{
    set({
      interviewCompleted:true,
      loading:false,
      waitingForFirstQuestion:false
    });
  },
  
  sendFollowUpRequest: () => {
    
     set({interviewFollowUpRequested:true})
    
  },



  

  
  initWebSocket: () => {
    if (get().ws && get().ws.readyState === WebSocket.OPEN) return;
       let session_id = get().session_id;
       if(!session_id) {
        session_id=getOrCreateSessionId();
  set({ session_id });
       }

return new Promise((resolve, reject) => {

    const ws = new WebSocket(`ws://localhost:8000/ws/${session_id}`);
    
    ws.onopen = () => {
      set({ 
        ws, 
        isConnected: true,
        reconnectAttempts: 0 
      });
        resolve();
  
    };
    
    ws.onerror = (e) => {
      console.error("WebSocket error:", e);
      set({ isConnected: false });
         reject(e);
    };
    
    ws.onclose = () => {
   
      const { reconnectAttempts, maxReconnectAttempts,interviewCompleted } = get();
      if(interviewCompleted) {
        set({ws:null,isConnected:false,session_id: null });
    

        return;
      }
      if (reconnectAttempts < maxReconnectAttempts) {
        const delay = Math.min(1000 * 2 ** reconnectAttempts, 30000);
            const newSessionId = uuidv4();
      try {
          localStorage.setItem("session_id", newSessionId);
          set({session_id:newSessionId})
        } catch (error) {
          console.warn("Could not save new session ID");
        }
        
        console.log(`Reconnecting with new session ${newSessionId} in ${delay}ms...`);
        setTimeout(() => {
          set({ reconnectAttempts: reconnectAttempts + 1 });
           get().initWebSocket();
        
        }, delay);
      } else {
        set({ 
          ws: null, 
          isConnected: false,
          reconnectAttempts: 0 
        });
      }
    };

    ws.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);
 if (data.type === "interview_completed" && data.message) {
  const completionMessage = {
    id: Date.now(),
    question: data.message,
    type: "completed",
  };

  const { messages } = get();

  set({
    messages: [...messages, completionMessage],
    currentMessage: completionMessage,
    session_id: null,
    interviewCompleted: true,
    loading: false,
    waitingForFirstQuestion: false,
  });

  get().playMessage(completionMessage);
  return;
}

       
      if (data.type === "error" && data.message) {
  const errorMessage = {
    id: Date.now(),
    question: data.message,
    type: "error",
  };

  const { messages } = get();

  // Add error to messages and play it with TTS + visemes
  set({
    currentMessage: errorMessage,
    messages: [...messages, errorMessage],
    loading: false,
  });

  get().playMessage(errorMessage);
  return;
}
if(data.type==='Introduction' && data.message){
  const introMessage = {
    id:Date.now(),
    question:data.message,
    type:"intro"
  }
  const {messages} = get();
  set({currentMessage:introMessage,messages:[...messages,introMessage],loading:false,});
  get().playMessage(introMessage);
  return;
}


             if (data.type === "question") {
      const message = {
        id: Date.now(),
        question: data.question,
        questionNumber: data.question_number,
        totalQuestions: data.total_questions,
        type: "question",
      };

     const messages = get().messages.filter(m => m.type !== "error");
 

      set({
        currentMessage: message,
        messages: [...messages, message],
        loading: false,
      });
      
  console.log("[WebSocket] Playing question message:", message);
      get().playMessage(message);
      return;
    }

       if (data.type==="follow-up-answer") {
        const message= {
          id:Date.now(),
          question:data.message,
          type:"followup"
        };
        const { messages } = get();
              set({
        currentMessage: message,
        messages: [...messages, message],
        loading: false,
      });
         get().playMessage(message);
      return;

       }

        
        const { currentMessage, messages } = get();
        if (currentMessage && data.response) {
          const updatedMessage = { ...currentMessage, answer: data.response };
      set({messages:messages.map(msg =>
            msg.id === currentMessage.id ? updatedMessage:msg),
            currentMessage:updatedMessage,
            loading: false
      });
          get().playMessage(updatedMessage);
        }
      } catch (error) {
        console.error("Error processing message:", error);
      }
    };

    set({ ws });
  });
},

  startInterview: async (initialInput) => {
    if (!initialInput?.trim()) return;
      if (get().interviewCompleted) {
    localStorage.removeItem("session_id");
    set({ session_id: null });
  }

    set({ 
      hasUserInteracted: true,
      waitingForFirstQuestion: true,
      loading: true ,
      interviewStarted:true
    });

    try {
      const { ws, isConnected } = get();
      if (!ws || !isConnected) {
        await get().initWebSocket();
     
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => {
            reject(new Error("Connection timeout"));
          }, 5000);
          
          const checkConnection = () => {
            const { ws: currentWs, isConnected: currentConnected } = get();
            if (currentWs && currentConnected && currentWs.readyState === WebSocket.OPEN) {
              clearTimeout(timeout);
              resolve();
            } else {
              setTimeout(checkConnection, 100);
            }
          };
          checkConnection();
        });
      }

      const { ws: finalWs } = get();
      if (finalWs && finalWs.readyState === WebSocket.OPEN) {
       
        finalWs.send(JSON.stringify({
          type: "start_interview",
          initial_input: initialInput
        }));
      }
    } catch (error) {
      console.error("Error starting interview:", error);
      set({ 
        loading: false, 
        waitingForFirstQuestion: false,
        hasUserInteracted: false ,
        interviewStarted: false
      });
    }
  },


  // Core AI Method
  askAI: async (question) => {
    if (!question) return;

    const message = { question, id: Date.now() };
    set({ loading: true, currentMessage: message });

    try {
      const { ws, isConnected } = get();
      if (!ws || !isConnected) {
        throw new Error("WebSocket not connected");
      }

      if (ws.readyState !== WebSocket.OPEN) {
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => {
            reject(new Error("Connection timeout"));
          }, 5000);
          
          ws.onopen = () => {
            clearTimeout(timeout);
            resolve();
          };
          
          ws.onerror = (e) => {
            clearTimeout(timeout);
            reject(e);
          };
        });
      }

     const { interviewFollowUpRequested } = get();
const messageType = interviewFollowUpRequested ? "followup" : "answer";


      ws.send(JSON.stringify({type:messageType,answer: question }));
       if (interviewFollowUpRequested) {
 
      set({ interviewFollowUpRequested: false });
    }
    } catch (error) {
      console.error("Error:", error);
      set({ loading: false });
    }
  },

  // TTS and Animation
  playMessage: async (message) => {
    console.log("playMessage called with:", message);
    set({ currentMessage: message });
    if (!message.audioPlayer) {
      set({ loading: true });
      try {
        const audioRes = await fetch(
          `/api/tts?teacher=${get().teacher}&text=${encodeURIComponent(message.question)}`
        );
        const audio = await audioRes.blob();
        const visemeHeader = audioRes.headers.get("visemes");
        const visemes = visemeHeader ? JSON.parse(visemeHeader) : [];
        // const visemes = JSON.parse(audioRes.headers.get("visemes") || "[]");
        const audioPlayer = new Audio(URL.createObjectURL(audio));
        // audioPlayer.onended = () => set({ currentMessage: null });
        audioPlayer.onended = () => {
          set({ currentMessage: null, currentVisemeId:null});
        }
        
        set({
          currentMessage: { ...message, audioPlayer, visemes },
          loading: false
        });
        await audioPlayer.play();
        get().syncVisemes(visemes, audioPlayer);
      } catch (error) {
        console.error("TTS Error:", error);
        set({ loading: false });
      }
    } else {
      message.audioPlayer.currentTime = 0;
      await message.audioPlayer.play();
      get().syncVisemes(message.visemes, message.audioPlayer);
    }
  },

  syncVisemes: (visemes, audioPlayer) => {
    let visemeIndex=0;
    const interval = setInterval(() => {
      if(!audioPlayer || audioPlayer.ended || visemeIndex >= visemes.length) {
        clearInterval(interval);
        set({currentVisemeId: null});
        return;
      }

      const currentTimeMs = audioPlayer.currentTime * 1000;  
      if(currentTimeMs >= visemes[visemeIndex][0]) {
        set({ currentVisemeId: visemes[visemeIndex][1] });
        visemeIndex++;
      }
    }, 20); 
   
  
  },

  // Other Methods
  stopMessage: () => {
    const { currentMessage } = get();
    currentMessage?.audioPlayer?.pause();
    set({ currentMessage: null });
  },
  
  setTeacher: (teacher) => {
    set({ 
      teacher,
      messages: get().messages.map(msg => ({ 
        ...msg, 
        audioPlayer: null 
      }))
    });
  },
  
  setClassroom: (classroom) => {
    set({ classroom: ["default", "alternative"].includes(classroom) 
      ? classroom 
      : "default" 
    });
  },


 resetInterview: () => {
    const { currentMessage } = get();
    
    
    if (currentMessage?.audioPlayer) {
      currentMessage.audioPlayer.pause();
    }
    
   
    try {
      localStorage.removeItem("session_id");
    } catch (error) {
      console.warn("Could not clear session from localStorage");
    }
    
    
    const { ws } = get();
    if (ws) {
      ws.close();
    }
    
    
    set({
      messages: [],
      currentMessage: null,
      loading: false,
      isConnected: false,
      ws: null,
      reconnectAttempts: 0,
      session_id: null,
      currentVisemeId: null,
      interviewStarted: false,
      interviewCompleted: false,
      waitingForFirstQuestion: false,
      hasUserInteracted: false
    });
  },

  
  cleanup: () => {
    const { currentMessage, ws } = get();
    
   
    if (currentMessage?.audioPlayer) {
      currentMessage.audioPlayer.pause();
    }
    
    
    
  }
}));

