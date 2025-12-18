

import Home from './home/Home.jsx';
import Particles from './particles.jsx';


import React from 'react'

function App() {
  return (
    <div className='w-full h[100%]  bg-black'>
      <div style={{ width: '100%', height: '900px', position: 'relative' }}>
        <Home/>
  <Particles
    particleColors={['#ffffff', '#ffffff']}
    particleCount={200}
    particleSpread={10}
    speed={0.1}
    particleBaseSize={100}
    moveParticlesOnHover={true}
    alphaParticles={false}
    disableRotation={false}
  />
  
</div>

    </div>
  )
}

export default App
