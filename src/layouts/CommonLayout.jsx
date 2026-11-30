import React from 'react'
import Header from '../components/common/Header & Footer/Header.jsx'
import Footer from '../components/common/Header & Footer/Footer.jsx'
import { Outlet } from 'react-router'

function CommonLayout() {
  return (
    <div>
        <Header />
        <Outlet />
        <Footer />
    </div>
  )
}

export default CommonLayout