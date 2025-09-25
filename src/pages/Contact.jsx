import React from 'react'
import Button from './Button'
import Card from './Card'

const Contact = () => {
    const test1 = () => {
        alert('green button')
    }
    const test2 = () => {
        alert('cyan button')
    }
    const test3 = () => {
        alert('warning button')
    }
    return (
        <>

            <Button title='get out' color='btn btn-success' test={test1} />
            <Button title='get in' color='btn btn-info' test={test2} />
            <Button title='get in out' color='btn btn-warning' test={test3} />


            <div className="container text-center ">
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3 ">
                    <div className="col">
                        <Card cardTitle="first card" cardBody="This is the first card." />
                    </div>
                    <div className="col">
                        <Card cardTitle="second card" cardBody="This is the second card." />
                    </div>
                    <div className="col">
                        <Card cardTitle="third card" cardBody="This is the third card." />
                    </div>
                    <div className="col">
                        <Card cardTitle="fourth card" cardBody="This is the fourth card." />
                    </div>
                    <div className="col">
                        <Card cardTitle="fifth card" cardBody="This is the fifth card." />
                    </div>
                    <div className="col">
                        <Card cardTitle="sixth card" cardBody="This is the sixth card." />
                    </div>
                    <div className="col">
                        <Card cardTitle="seventh card" cardBody="This is the seventh card." />
                    </div>
                    <div className="col">
                        <Card cardTitle="eighth card" cardBody="This is the eighth card." />
                    </div>
                    
                </div>
            </div>

        </>
    )
}

export default Contact