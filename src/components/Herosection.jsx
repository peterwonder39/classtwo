import React from 'react'
import myHero from '../assets/Ellipse 104.png'

const Herosection = () => {
    return (
        <div style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
            <div style={{fontSize:'64px',fontWeight:'600',width:'400px'}}>here is my hero section</div>
            <img src={myHero} style={{height:'200px',width:'200px'}} alt="" />

        </div>
    )
}

export default Herosection