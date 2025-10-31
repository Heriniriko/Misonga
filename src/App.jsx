import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'

/* function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="inline-flex gap-4 mb-4">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 className="text-3xl font-bold text-red-600">Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs text-red">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
} */

/* function App(){
  return (
    <BrowserRouter>
      <header className='w-full bg-amber-800'>

      </header>
      <nav className="p-4 bg-emerald-600 text-white grid gap-4">
        <Link to="/" className='text-white'>Accueil</Link>
        <Link to="/about">À propos</Link>
      </nav>

      <div className="p-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
} */

function App(){
  return (
    <div className='grid sm:grid-cols-1 md:grid-cols-[15vw_1fr] md:grid-row-[10vh_90vh] h-screen gap-0 box-border p-0.5'>
      <navside className='h-[99.5vh] w-full row-span-2 border-2 border-black box-border mr-0.5 text-center font-bold text-black'>
        
        <ul className='flex flex-col p-1 mt-[9.25vh]'>
          <li className='flex flex-row items-center justify-center mt-2'>
            <a className='block border-2 border-box border-black w-full py-3 rounded-md' href="">Arrivé</a>
          </li>
          <li className='flex flex-row items-center justify-center mt-2'>
            <a className='block border-2 border-box border-black w-full py-3 rounded-md' href="">Catégorie</a>
          </li>
          <li className='flex flex-row items-center justify-center mt-2'>
            <a className='block border-2 border-box border-black w-full py-3 rounded-md' href="">Client</a>
          </li>
          <li className='flex flex-row items-center justify-center mt-2'>
            <a className='block border-2 border-box border-black w-full py-3 rounded-md' href="">Chambre</a>
          </li>
          <li className='flex flex-row items-center justify-center mt-2'>
            <a className='block border-2 border-box border-black w-full py-3 rounded-md' href="">Reservation</a>
          </li>
          <li className='flex flex-row items-center justify-center mt-2'>
            <a className='block border-2 border-box border-black w-full py-3 rounded-md' href="">Paiement</a>
          </li>
          <li className='flex flex-row items-center justify-center mt-2'>
            <a className='block border-2 border-box border-black w-full py-3 rounded-md' href="">Tarif</a>
          </li>
        </ul>
      </navside>
      <div className='col-start-2 col-span-2 h-[10vh] border-2 border-black box-border ml-0.5'>2</div>
      <div className='flex items-center justify-center h-[89.25vh] col-span-2 col-start-2 border-2 border-black box-border mt-0.5 ml-0.5 font-extrabold text-black'>Main</div>
      {/* <div className='bg-yellow-300'>3</div> */}
    </div>
  )
}

export default App