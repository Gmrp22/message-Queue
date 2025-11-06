import { useState, useEffect, useRef } from 'react';

function App() {
  const [messages, setMessages] = useState([]);
    const [user, setUser] = useState('');
  const [input, setInput] = useState('');
   const ws = useRef(null); // <- aquí guardamos la conexión WebSocket

useEffect(() => {
  if(user === '') {
    const name = prompt('Ingresa tu nombre:');
    setUser(name || 'Anonymous');
  }
    fetch('http://localhost:8000/api/messages')
      .then(res => res.json())
      .then(data => setMessages(data));


    ws.current = new WebSocket('ws://localhost:8000/ws');


  ws.current.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    setMessages(prev => [...prev, msg]);
  };
    ws.current.onopen = () => console.log('Connected via WS');
    ws.current.onclose = () => console.log('Disconnected WS');

  return () => ws.current.close();
}, []);

  function sendMessage() {
    if (!input || ws.current.readyState !== WebSocket.OPEN) return;

    ws.current.send(JSON.stringify({ user, text: input }));
    setInput('');
  }

  return (
    <div>
      <h1>Chat</h1>
      <ul>
        {messages.map(m => (
       <li key={m.id}><b>{m.user}:</b> {m.text}</li>
        ))}
      </ul>
            <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Escribe un mensaje"
      />
      <button onClick={sendMessage}>Enviar</button>
    </div>
  );
}

export default App;
