import './App.css'
import Batsman from './Batsman'
import Counter from './counter'

function App() {
  
  function handleClick(){
    alert("Clicked")
  }
  const handleClick2 = () => {
    alert("Click 2")
  }
  const handleClick4 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me 2</button>
      <button onClick={() => alert("click 3")}>Click Me 3</button>
      <button onClick={() => handleClick4(10)}>Click Me 4</button>
    </>
  )
}

export default App
