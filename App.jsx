import { useState } from 'react'
import './App.css'
import Header from './components/header/header'
import { Outlet } from 'react-router-dom'


function App() {

  return (
    <>
      <Header />
      <main className='main'>
        <Outlet />
      </main>
    </>
  )
}

export default App
