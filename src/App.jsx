import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <h1>hi</h1>
      <Friend></Friend>
      <Developer name='omar' tech='Javascript' ></Developer>
      <Developer  name='faruk' tech='python'></Developer>
      <Player name='Messi' goal='200' ></Player>
      <Player name='Nymar' goal='100' ></Player>
      
      
      
    </>
  )
}

function Player({name,goal}){
  return(
    <div style={{
      border: '2px solid red',
      borderRadius: '10px',
      margin: '10px',
      padding: '10px'
    }}>
      <h2>Name: {name}</h2>
      <p>Goal: {goal}</p>
    </div>
  )
}

function  Developer(props){
  return(
    <div  style={{
      border: '2px solid red',
      borderRadius: '10px',
      margin: '10px',
      padding: '10px'
    }}>
      <h2>Developer:{props.name}</h2>
      <p>Technology:{props.tech}</p>
       
    </div>
  )
}



function Pet(){
  return(
    <div>
      <h2>Dog</h2>
      <h2>Cat</h2>
      <h2>Parrot</h2>
    </div>
  )
}

function Person(){
  const age = 17;
  return (
    <p>I am Siraje {age}</p>
  )
}

function Friend (){
  return (
    <div>
      <h2>Rafiq</h2>
      <h2>Jamal</h2>
      <h2>Salam</h2>
    </div>
  )
}

function Sports(){
  return (
    <div>
      <h3>Cricket </h3>
      <h3>Football </h3>
      <h3>Hockey </h3>
    </div>
  )
}
export default App
