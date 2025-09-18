import React from 'react'
import Header from "../components/Header"
import Footer from "../components/Footer"
import { Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <>
      <header><Header /></header>
      <main className='grow'>
        <Outlet />
      </main>
      <footer><Footer /></footer>
    </>
  )
}

export default MainLayout