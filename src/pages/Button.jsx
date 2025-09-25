import React from 'react'

const Button = ({ title, color, padding, test }) => {
    
    


    return (
        <>
            <button className={`${color} ${padding}`} onClick={test}>{title}</button>
        </>
    )
}

export default Button