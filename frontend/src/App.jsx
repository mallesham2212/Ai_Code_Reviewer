import React, { useState, useEffect } from "react";
import axios from "axios";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-jsx";
import "prismjs/themes/prism.css";
import "./App.css";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";

function App() {
  const [code, setCode] = useState(
    `function add(a, b) {\n  return a + b;\n}`
  );

  const [review, setReview] = useState("");

  const handleReview = async () => {
    try {
      const response = await axios.post("http://localhost:3000/ai/viewreview", { code });
      setReview(response.data); // ✅ use review state instead of code
    } catch (err) {
      console.error("Error fetching review:", err);
    }
  };

  useEffect(() => {
    Prism.highlightAll();
  }, [review]); // highlight again when review updates

  return (
    <main>
      <div className="left">
        <div className="prompt">
          <Editor 
            value={code}
            className="editor"
            onValueChange={(newCode) => setCode(newCode)}
            highlight={(code) =>
              Prism.highlight(code || "", Prism.languages.javascript, "javascript")
            }
            padding={10}
            style={{
            fontFamily: '"Fira code", "Fira Mono", monospace',
            fontSize: 12,
            minHeight: "100%",   
            width: "100%",
            overflow: "auto",   
          }}
          />
        </div>
        <div onClick={handleReview} className="review">
          Review My Code
        </div>
      </div>
      <div className="right">
        <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
      </div>
    </main>
  );
}

export default App;
