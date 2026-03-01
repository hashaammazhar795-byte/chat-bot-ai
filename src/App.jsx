import { useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [count, setCount] = useState(0)
  const [querry, setQuerry] = useState('')
  const [chatlist, setChatlist] = useState([])


  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
            setChatlist((prev) => [...prev, { source: "user", text: querry }]);

      const apiRes = await axios.post("https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
       
        {
          "contents": [
            {
              "parts": [
                {
                  "text": querry
                }
              ]
            }
          ]
        },
         {
          headers: {
            "x-goog-api-key": "AIzaSyDywJSre4NJ6vR1LgorL25hUo5lyIwQ3vw"
            , "Content-Type": "application/json"
          }
        }
      );
      const aiRes = apiRes.data.candidates[0].content.parts[0].text;
      setChatlist((prev) => [...prev, { source: "ai", text: aiRes }]);
      console.log(aiRes);
    }

    catch (err) {
      console.log(err); 
    }

  }
  return (
    <>
      <h1>Chat Bot</h1>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter Your Querry' id='querry' name='querry'
          className="rounded p-4 border-black border-2" onChange={(e) => setQuerry(e.target.value)} />




        <button type='submit' className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Send
        </button>
      </form>

    {chatlist.map((ms) => (
      <div>
        <div>
          source : {ms.source}
        </div>
        <div>
          {ms.text}
        </div>
      </div>
    ))}
    </>
  );
}

export default App
