import { useState } from 'react'
import { transacciones } from './transacciones'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {


  const gastosNegativos = transacciones.filter(t => t.monto < 0)

  const gastosPositivos = transacciones.filter(t => t.monto > 0)

  const totalNegativos = gastosNegativos.reduce((acc, t) => acc + t.monto, 0)
  const totalPositivos = gastosPositivos.reduce((acc, t) => acc + t.monto, 0)


  const estadoCuenta = totalPositivos + totalNegativos

  console.log('Total ingresos:', totalPositivos.toFixed(2))
  console.log('Total egresos:', totalNegativos.toFixed(2))
  console.log('Diferencia (saldo):', estadoCuenta.toFixed(2))

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
    {/* Estado de cuenta solo por consola */}
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App

