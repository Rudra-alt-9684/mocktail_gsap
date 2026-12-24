import React from 'react'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'
import Navbar from './components/Navbar'

gsap.registerPlugin(ScrollTrigger, SplitText)

const App = () => {
  return (
    /*<div className='flex-center h-screen'>
      <h1 className='text-3xl text-indigo-300'>Hello GSAP!</h1> 
    </div>*/
    
    <main>
        <Navbar/>
    </main>

  )
}

export default App