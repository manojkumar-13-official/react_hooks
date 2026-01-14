import React from 'react'
import Counter from './components/state/Counter'
import Cart from './components/state/Cart'
import UseEffectExample from './components/effect/UseEffectExample'
import Home from './components/home/Home'

const App = () => {
  return (
    <div className='min-h-screen bg-gray-800'>
      {/* <Counter/> */}
      {/* <Cart/> */}
      {/* <UseEffectExample/> */}
      <Home/>
    </div>
  )
}

export default App