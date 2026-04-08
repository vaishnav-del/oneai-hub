import React, { useState } from "react";
import axios from "axios";

function TextAI() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/generate-text",
        {
          text: input,
        }
      );

      setOutput(res.data.result);
    } catch (error) {
      console.error(error);
      setOutput("Error connecting backend");
    }
  };

  return (
    <div>
      <h2>Text AI</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter text"
      />

      <button onClick={handleSubmit}>Generate</button>

      <p>{output}</p>
    </div>
  );
}

export default TextAI;