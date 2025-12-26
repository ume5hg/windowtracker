import { useState } from 'react'
import './App.css'
import WindowTracker from './components/WindowTracker'
function App() {
  const[show, setShow]= useState(true);
  function handleClick(){
    setShow(prev => (!prev))
  }

  return (
    <div className="main">
      <button className="toggle-btn"
        onClick={handleClick}>Toggle WIndow Tracker</button>
      {show && <WindowTracker/>}
    </div>
  )
}

export default App
