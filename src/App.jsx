import { useState } from 'react'
 
import './App.css'
import LoadingPage from './components/Loadingpage/LoadingPage'
 
 
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <LoadingPage/>
        
    </>
  )
}

export default App
