import React, { useState } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import Middle from "./components/Middle/Middle";

const App = () => {
  const [prompt, setPrompt] = useState("");     // user input
  const [response, setResponse] = useState(""); // Gemini output

  // when user clicks "New Chat"
  const handleNewChat = () => {
    setPrompt("");
    setResponse("");
  };

  return (
    <>
      <Sidebar onNewChat={handleNewChat} />
      <Middle 
        prompt={prompt} 
        setPrompt={setPrompt} 
        response={response} 
        setResponse={setResponse} 
      />
    </>
  );
};

export default App;
