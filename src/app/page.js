"use client";
import { Experience } from "@/components/Experience";
import { useState } from "react";
import UserDetailsForm from "@/components/UserDetailsForm";
import InterviewModel from "@/components/StartInterview";

export default function Home() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  return (
    <main className="h-screen min-h-screen">
      {formSubmitted ?(<Experience/>):(
     <div className='w-full bg-primary min-h-screen flex place-items-center flex-1'>  <InterviewModel onSubmit={() => setFormSubmitted(true)} /></div> 
      )}
    
    </main>
  );
}
