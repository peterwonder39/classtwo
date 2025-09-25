import React from 'react'
import myImage from "../assets/react.svg"

const Navbar = () => {
    return (
        <div>
            <nav style={{ backgroundColor: `black`, display: 'flex', justifyContent: 'space-between', padding: `20px 200px` }}>
                <img src={myImage} alt="" />
                <u style={{color:'white',listStyle:'none'}}l>
                    <li style={{display:'inline-block',marginLeft:'140px'}}>home</li>
                    <li style={{display:'inline-block',marginLeft:'140px'}}>about</li>
                    <li style={{display:'inline-block',marginLeft:'140px'}}>contact</li>
                </u>
            </nav>
        </div>
    )
}

export default Navbar



