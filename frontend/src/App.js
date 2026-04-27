import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  const API = process.env.REACT_APP_API_URL;

  // GET request
  useEffect(() => {
    fetch(`${API}/api/test`)
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.log(err));
  }, [API]);

  // POST request
  const sendData = async () => {
    try {
      const res = await fetch(`${API}/api/data`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: input }),
      });

      const data = await res.json();
      setResponse(data.data.name);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Frontend Connected</h1>

      <h2>GET API:</h2>
      <p>{message}</p>

      <h2>POST API:</h2>
      <input
        type="text"
        placeholder="Enter name"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={sendData}>Send</button>

      <p>Response: {response}</p>
    </div>
  );
}

export default App;