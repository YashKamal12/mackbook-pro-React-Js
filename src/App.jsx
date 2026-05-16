import { Canvas } from '@react-three/fiber'
import React from 'react'
import "./style.css"
import {
  Environment,
  OrbitControls,
  ScrollControls
} from '@react-three/drei'

import MacContainer from './MacContainer'

const App = () => {

  return (
    <div className="w-full h-screen font-['Helvetica_Now_Display']">
      <div className='navbar line flex gap-8 py-5 absolute top-0 left-1/2 -translate-x-1/2'>
      {["iphone","iPad","services","ios","mac","products","iphone","iPad","services","ios","mac","products"].map(e=><a href='' className='text-white font-[400] text-sm capitalize'>{e}</a>)}

      </div>

      <div className='absolute flex flex-col items-center text-white top-25  left-1/2 -translate-x-1/2 '>
        <h3 className='masked text-7xl tracking-tighter font-[700]'>macbook pro.</h3>
        <h5>Oh so pro  !</h5>
        <p className='text-center w-2/4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis odio in animi quibusdam aliquam at exercitationem a laborum aperiam magnam.</p>
      </div>

      <Canvas camera={{ fov: 14, position: [0, -10, 220] }}>

        <OrbitControls />

        <Environment files="./monochrome_studio_02_4k.exr" />

        <ScrollControls pages={3}>
          <MacContainer />
        </ScrollControls>

      </Canvas>

    </div>
  )
}

export default App