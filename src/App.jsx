import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import City from './pages/Chat'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Chat from './pages/Chat'

function App() {

  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path='chats' element={<Chat />} />
    </Routes>
    // posts/1
    // users/3233
  )
}

export default App
