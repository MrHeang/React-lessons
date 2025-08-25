import React from 'react'
import '../styles/style.css'
import Header from '../components/Header'
import Products from '../components/Products'
import Intro from '../components/Intro'
import Footer from '../components/Footer'
import ListStudent from '../components/ListStudent'


export default function HomePage() {
  return (
    <div className='content'>
        <Header/>
        <Products/>
        <ListStudent/>
        <Intro/>
        <Footer/>
    </div>
  )
}
