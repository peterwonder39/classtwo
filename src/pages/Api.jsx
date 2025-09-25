import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Api = () => {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        let url = 'https://fakestoreapi.com/products'
        axios.get(url).then((res) => {
            console.log(res.data)
            setProducts(res.data)
            setLoading(false)
        }).catch((err) => {
            console.error("Error fetching data: ", err)
        })

        const timer = setTimeout(() => {
            setLoading(false)
        })
        return () => clearTimeout(timer)
    }, [])
    return (
        <>
            {loading ? <div className='spinner-border text-success' role='status'>
                <span className='visually-hidden'>Loading...</span>
            </div> :
                <div style={{ display: 'flex', flexWrap: "wrap", gap: '20px', margintop: '20px', justifyContent: 'center' }}>
                    {products.map((product, index) => (
                        <div key={index} style={{ border: '1px solid #ccc', borderRadius: '10px', padding: '10px',      width: '200px', textAlign: 'center' }}>
                            <img src={product.image} style={{ width: '300px', height: '200px', objectFit: 'contain', borderRadius: "10px", margin: "0px auto" }} />
                            <p>{product.price}</p>
                            <p>{product.category}</p>
                            <p>{product.rating.rate}</p>
                            <p>{product.rating.count}</p>
                            <button style={{ border: "none", padding: "15px 30px", borderRadius: "30px" }}>add to c</button>

                        </div>


                    ))
                                        }
                                    </div>
                                }
                            </>
                        )
                    }
                    
                    export default Api