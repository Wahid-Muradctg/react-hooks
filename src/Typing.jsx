import { useState, useEffect } from "react";

function Typing() {
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!text) return;

    setTyping(true);

    const timeout = setTimeout(() => {
      setTyping(false);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [text]);

  return (
    <div>
      <input onChange={(e) => setText(e.target.value)} />
      <h3>
        {text === "" ? "Empty": typing ? "Typing..." : "Stopped"}
      </h3>
    </div>
  );
}

export default Typing;