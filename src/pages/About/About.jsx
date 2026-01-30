import React from 'react'
import img from './assets/img3.png'
import img1 from './assets/img4.png'
import img2 from './assets/img5.png'
import './About.css'


function About() {
  return (
        <>
        <img src={img} alt="" />
        <div className="Crads">
            <div className="Crad">
                <img src={img1} alt="" />
            </div>
            <div className="Crad">
                <h1>Device Category</h1>
                <div className="cate">
                    <div className="dev">
                        <h1>📱</h1>
                        <h2>Mobile</h2>
                        <p>96.42%</p>
                    </div>
                    <div className="dev">
                     <h1>💻</h1>
                     <h2>Desktop</h2>
                     <p>2.76%</p>
                    </div>
                    <div className="dev">
                    <h1>📵</h1>
                    <h2>Tablet</h2>
                    <p>0.82%</p>
                    </div>
                    <div className="dev">
                     <h1>📺</h1>
                    <h2>TV</h2>
                    <p>12.3%</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="Crads">
              <div className="Crad">
                <img src={img2} alt="" />
            </div>
            <div className="Crad">
                <h1>Device Category</h1>
                <div className="cate">
                    <div className="dev">
                        <h1>PK</h1>
                        <h2>Pokiston</h2>
                        <p>54%</p>
                    </div>
                    <div className="dev">
                     <h1>GR</h1>
                     <h2>Germaniya</h2>
                     <p>37%</p>
                    </div>
                    <div className="dev">
                    <h1>AQSH</h1>
                    <h2>Amirka</h2>
                    <p>27%</p>
                    </div>
                    <div className="dev">
                     <h1>SP</h1>
                    <h2>Spain</h2>
                    <p>25%</p>
                    </div>
                </div>
            </div>
        </div>
        </>
  )
}

export default About