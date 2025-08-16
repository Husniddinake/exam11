import React from 'react'
import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'  


const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />
      <Main />
      <Footer />
    </div>
  )
}

export default App