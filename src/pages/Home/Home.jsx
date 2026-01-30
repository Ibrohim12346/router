import React from 'react'
import './Home.css'
import img1 from './assets/img.png'
import img2 from './assets/img1.png'
import img3 from './assets/img2.png'

function Home() {
  return (
    <>

<img src={img1} alt="" />
<img src={img3} alt="" />

    <div className="Cards">
        <div className="Card">
            <h1>📦</h1>
            <p>Bento 3D Kit</p>
            <h2>Illustration</h2>
        </div>
        <div className="Card">
            <h1>📦</h1>
            <p>Bento 3D Kit</p>
            <h2>Coded Template</h2>
        </div>
        <div className="Card">
            <h1>📦</h1>
            <p>Bento 3D Kit</p>
            <h2>Illustration</h2>
        </div>
    </div>
    <img src={img2} alt="" />
    </>
  )
}

export default Home