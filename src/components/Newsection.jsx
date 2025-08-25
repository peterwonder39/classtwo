import React from 'react'

const Newsection = () => {
    let myName = "victor wonder";
    let myProfession = "Software Engineer";
    let myAge = 30;

    const increaseAge = () =>{
        myAge++
        console.log(`i am ${myAge} today`);
        document.getElementById("show2").innerHTML = `my age is now ${myAge}`;
        
    }

    const clickMe = (num) => {
        let display = `${num} is already here`
        console.log(display);
        document.getElementById("show").innerHTML = display;
        
    }
    return (
        <div  className='card bg-body-secondary w-50 mx-auto text-center my-2 py-2'>
            <h1>my name {myName}</h1>
            <h2>i am a {myProfession}</h2>
            <h3>i am {myAge} years old</h3>
            <button onClick={()=>clickMe(12)} className='btn btn-outline-secondary w-25 mx-auto'>check</button>
            <button onClick={()=>increaseAge()} className='btn btn-outline-secondary w-25 mx-auto'>age</button>
            <div id="show"></div>
            <div id="show2"></div>
        </div>
    )
}

export default Newsection