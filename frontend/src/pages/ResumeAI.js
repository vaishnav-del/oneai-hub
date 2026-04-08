import React, { useState } from "react";
import axios from "axios";

function ResumeAI() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const generateResume = async () => {
    const res = await axios.post("http://127.0.0.1:8000/resume", {
      text: input,
    });
    setOutput(res.data.result);
  };

  return (
    <div>
      <h2>Resume Builder</h2>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter details"
      />
      <button onClick={generateResume}>Generate Resume</button>
      <p>{output}</p>
    </div>
  );
}

export default ResumeAI;