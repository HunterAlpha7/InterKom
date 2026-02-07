import React from 'react'
import Login from './components/login'
import Register from './components/Register'
import Navlinks from './components/Navlinks'
import Chatbox from './components/Chatbox'
import Chatlist from './components/Chatlist'

const App = () => {
  return (
    <div>
      <Navlinks />
      <Chatlist />
      <Chatbox />
      <div className ="hidden">
        <Login />
        <Register />
      </div>
    </div>
  )
}

export default App
