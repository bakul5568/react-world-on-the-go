import { Suspense } from 'react';
import './App.css'
import Countries from './Countries';

function App() {

  return (
    <>
      <Suspense>
        <Countries></Countries>
      </Suspense>
      <h1>Vite + React</h1>
      
    </>
  )
}

export default App
