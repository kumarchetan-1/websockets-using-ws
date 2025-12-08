import { useEffect, useState } from 'react'
import './App.css'


function useSocket() {
  const [socketIns, setSocket] = useState<null | WebSocket>(null)

  useEffect(()=>{
  const socket = new WebSocket("ws://localhost:8080")
  socket.onopen = () => {
   console.log("WS connected");
   setSocket(socket)
  }

  return ()=>{
    socket.close()
   }
  }, [])

  return socketIns
}

function App(){
  const socket = useSocket()
  const [ message, setMessage] =  useState("")
  const [latestMessage, setLatestMessage] = useState<string[]>([])

  useEffect(()=>{
     socket.onmessage = (msg) => {
      console.log("Received message : ", msg.data );
      setLatestMessage(m => [...m, msg.data])
     }


  }, [])

  if (!socketIns) {
    return <div> Loading... </div>
  }

  return <>
  <input type="text" name="msg" id="msg" value={message}
   onChange={(e)=>{
    setMessage(e.target.value)
   }}
  />
  <button disabled={!message.trim()} onClick={()=>{
    if (socketIns && message.trim()) {
      socketIns.send(message)
      setMessage("") // Clear after sending
    }
  }}>Send Message</button>

<div>
  {latestMessage.map((msg, i) => (
    <div key={i}>{msg}</div>
  ))}
  {/* <div ref={bottomRef} /> */}
</div>
  </>
}

export default App
