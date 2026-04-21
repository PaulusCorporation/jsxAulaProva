import React from 'react'
import Saudacao from './components/Saudacao'
import Adicao from './components/Adicao'
import Subtracacao from './components/Subtracacao'
import Multiplicacao from './components/multiplicacao'
import Divisao from './components/Divisao'

const App = () => {
  return (
    <div>
      <Saudacao nome= "Paulo" idade={23} />
      <Adicao num1={10} num3= {34}/>
      <Subtracacao num1={54} num2={34}/>
      <Multiplicacao num1={98} num2={45}/>
      <Divisao num1={89} num2={56} />
    </div>
  )
}

export default App