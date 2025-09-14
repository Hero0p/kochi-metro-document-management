import { useState } from 'react'
import LandingPage  from './components/LandingPage'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="fixed inset-0 -z-10 w-screen h-screen bg-black bg-grid">
      <div className="absolute left-0 right-0 top-[-10%] h-[1000px] w-[1000px] rounded-full 
        bg-[radial-gradient(circle_400px_at_50%_300px,#fbfbfb36,transparent)]">
      </div>
    </div>
    <LandingPage />
    


    </>
  )
}

export default App

{/* <div class="absolute top-0 z-[-2] h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div> */}