import { useEffect, useState } from 'react'
import './App.css'

function App(){
  const [socketIns, setSocket] = useState<null | WebSocket>(null)
  const [ messages, setMessages] =  useState([])
  // const [latestMessage, setLatestMessage] = useState("")

  useEffect(()=>{
     const socket = new WebSocket("ws://localhost:8080")
     socket.onopen = () => {
      console.log("WS connected");
      setSocket(socket)
     }

     socket.onmessage = (msg) => {
      console.log("Received message : ", msg.data );
      setMessages(m => [...m, msg.data])
     }
  }, [])

  if (!socketIns) {
    return <div> Loading... </div>
  }

  return <>
  {messages.map((msg, i)=>{
   return <div key={i}>{msg}</div>
  })}
  </>
}

export default App
