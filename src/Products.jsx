
import React, { useState, useEffect } from 'react';


const Products = () => {
    const [ProductName, setProductName] = useState('');
    const [Price, setProductPrice] = useState('');
    const [Description, setProductDescription] = useState('');
    const [imageUrl, setProductImageUrl] = useState('');
    const [products, setProducts] = useState([]);
    const [editIndex, setEditIndex] = useState(null); 

    
    useEffect(() => {
        const savedProducts = localStorage.getItem('products');
        if (savedProducts) {
            setProducts(JSON.parse(savedProducts));
        }
    }, []);

    
    useEffect(() => {
        localStorage.setItem('products', JSON.stringify(products));
    }, [products]);

    const addProduct = () => {
        if (!ProductName || !Price || !Description || !imageUrl) {
            alert('Please fill in all fields');
            return;
        }

        let newProduct = { ProductName, Price, Description, imageUrl };

        if (editIndex !== null) {
            
            const updatedProducts = [...products];
            updatedProducts[editIndex] = newProduct;
            setProducts(updatedProducts);
            setEditIndex(null);
        } else {
            
            setProducts([...products, newProduct]);
        }

        
        setProductName('');
        setProductPrice('');
        setProductDescription('');
        setProductImageUrl('');
    };

    const deleteProduct = (index) => {
        const updatedProducts = products.filter((_, i) => i !== index);
        setProducts(updatedProducts);
    };

    const editProduct = (index) => {
        const product = products[index];
        setProductName(product.ProductName);
        setProductPrice(product.Price);
        setProductDescription(product.Description);
        setProductImageUrl(product.imageUrl);
        setEditIndex(index);
    };

    return (
        <div style={{ padding: '20px', fontFamily: '' }}>
            <h1>MINI MART</h1>
            <p>Welcome to Mini Mart, your one-stop shop for all you need</p>

            
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Name"
                    value={ProductName}
                    onChange={(e) => setProductName(e.target.value)}
                    style={{ display: 'block', margin: '5px 0', padding: '4px', width: '50%', borderRadius: '20px' }}
                />
                <input
                    type="text"
                    placeholder="Product Price"
                    value={Price}
                    onChange={(e) => setProductPrice(e.target.value)}
                    style={{ display: 'block', margin: '5px 0', padding: '4px', width: '50%', borderRadius: '20px' }}
                />
                <input
                    type="text"
                    placeholder="Product Description"
                    value={Description}
                    onChange={(e) => setProductDescription(e.target.value)}
                    style={{ display: 'block', margin: '5px 0', padding: '4px', width: '50%', borderRadius: '20px' }}
                />
                <input
                    type="text"
                    placeholder="Product Image URL"
                    value={imageUrl}
                    onChange={(e) => setProductImageUrl(e.target.value)}
                    style={{ display: 'block', margin: '5px 0', padding: '4px', width: '50%', borderRadius: '20px' }}
                />
                <button
                    onClick={addProduct}
                    style={{
                        background: '#6c2bd9',
                        color: 'white',
                        padding: '10px 15px',
                        border: 'none', 
                        borderRadius: '20px',
                        cursor: 'pointer',
                        marginTop: '10px',
                    }}
                >
                    {editIndex !== null ? 'Update Product' : 'Add Product'}
                </button>
                
            </div>

            
            
            <div>
                {products.map((product, index) => (
                    <div
                        key={index}
                        style={{
                            padding: '10px',
                            marginBottom: '10px',
                            alignItems: 'flex-start',
                        }}
                    >
                        <img
                            alt={product.ProductName}
                            src={product.imageUrl}
                            style={{
                                width: '200px',
                                height: '200px',
                                objectFit: 'cover',
                                
                            }}
                        />
                        <div style={{  }}>
                            <h3>{product.ProductName}</h3>
                            <p>
                                <strong>Price:</strong> ${product.Price}
                            </p>
                            <p>{product.Description}</p>

                            <button
                                onClick={() => editProduct(index)}
                                style={{
                                    marginRight: '10px',
                                    background: 'green',
                                    color: 'white',
                                    padding: '5px 10px',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                }}
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => deleteProduct(index)}
                                style={{
                                    background: 'red',
                                    color: 'white',
                                    padding: '5px 10px',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    );
};

export default Products;
