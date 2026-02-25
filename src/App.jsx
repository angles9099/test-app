import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <Header />
      <main className="main">
        <section className="hero">
          <h2>Welcome to Test App</h2>
          <p>A React application built with Vite.</p>
        </section>
        <section className="counter">
          <button onClick={() => setCount((c) => c + 1)}>
            Count is {count}
          </button>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
