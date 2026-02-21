import { useState } from 'react'
import './App.css'
import Block from './components/block'


//type Cell = "X" | "O" | null;
function App() {
//my code
const [state, setState] = useState(Array(9).fill(null));
const [currentTurn, setCurrentTurn] = useState("X");
 
// check wining logic
const checkWinner = (state : any[]) =>{
  const win =[
    [ 0, 1, 2],
    [ 3, 4, 5],
    [ 6, 7, 8],
    [ 0, 3, 6],
    [ 1, 4, 7],
    [ 2, 5, 8],
    [ 0, 4, 8],
    [ 2, 4, 6]
  ];
  for (let i=0; i<win.length; i++){
    const [a,b,c] = win[i];   // This is called array destructuring. 
    if(state[a] !== null && state[a] === state[b] && state[c]===state[a]) return true;
  }
 return false;
}


const handleBlockClick = (index : number) =>{
let stateCopy =Array.from(state);
stateCopy[index] = currentTurn;


// Check if someone wno the game  
const win=checkWinner(stateCopy);
if(win){
  alert(`${ currentTurn} won the game.`)
}

setCurrentTurn(currentTurn==="X" ? "O" : "X");
setState(stateCopy);

}


  return (
   <div className="board">
    <div className="row"> 
      <Block onClick={() =>handleBlockClick(0)} value={state[0]} /> 
      <Block onClick={() =>handleBlockClick(1)} value={state[1]}/> 
      <Block onClick={() =>handleBlockClick(2)} value={state[2]}/> 
      </div>
    <div className="row"> 
      <Block onClick={() =>handleBlockClick(3)} value={state[3]}/> 
      <Block onClick={() =>handleBlockClick(4)} value={state[4]}/> 
      <Block onClick={() =>handleBlockClick(5)} value={state[5]}/> 
      </div>
    <div className="row"> 
      <Block onClick={() =>handleBlockClick(6)} value={state[6]}/>
      <Block onClick={() =>handleBlockClick(7)} value={state[7]}/>
      <Block onClick={() =>handleBlockClick(8)} value={state[8]}/>
       </div>
   </div>
  )
}

export default App
