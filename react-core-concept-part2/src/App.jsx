import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'

function App() {
  const [count, setCount] = useState(0)

  function hendalClick(){
    alert('error the page');
  }
    const pendel=()=>{
      alert('hi ek')
    }
  const handleAdd5=(num)=>{
    const newna= num + 5;
    alert(newna);
}

  return (
    <>
      <div>
        
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
     
      <h1>Vite + React</h1>
       <Counter></Counter>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      <button onClick={hendalClick}>Click here</button>
      <button onClick={pendel}>ki bolo</button>
      <button onClick={()=>alert('kio')}>click3</button>
      <button onClick={()=>handleAdd5(15)}>cleck add</button>
    </>
  )
}

export default App
