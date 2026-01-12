import React from 'react'
import Counter from './components/state/Counter'
import Cart from './components/state/Cart'
import UseEffectExample from './components/effect/UseEffectExample'

const App = () => {
  return (
    <div className='min-h-screen bg-gray-800'>
      <Counter/>
      {/* <Cart/> */}
      {/* <UseEffectExample/> */}
    </div>
  )
}

export default App