import React, { useState } from 'react'

const Profile = () => {
    const [Username, setUsername] = useState('')
    const [Age, setAge] = useState('')
    const [ProfilePicture, setProfilePicture] = useState('')
    const [Editindex, setEditindex] = useState(null)


    useEffect(() => {
            const savedProducts = localStorage.getItem('profile');
            if (savedProducts) {
                setProducts(JSON.parse(savedProducts));
            }
        }, []);
    
        
        useEffect(() => {
            localStorage.setItem('profile', JSON.stringify(Profile));
        }, [Profile]);
    return (
        <div>
            <input
                    type="text"
                    placeholder="name"
                    value={Username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={{ display: 'block', margin: '5px 0', padding: '4px', width: '50%', borderRadius: '20px' }}
                />
                <input
                    type="text"
                    placeholder="age"
                    value={Age}
                    onChange={(e) => setAge(e.target.value)}
                    style={{ display: 'block', margin: '5px 0', padding: '4px', width: '50%', borderRadius: '20px' }}
                />
                <input
                    type="text"
                    placeholder="profile picture"
                    value={ProfilePicture}
                    onChange={(e) => setProfilePicture(e.target.value)}
                    style={{ display: 'block', margin: '5px 0', padding: '4px', width: '50%', borderRadius: '20px' }}
                />
                <button
                    onClick={addProduct}
                    style={{
                        background: 'green',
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
    )
}

export default Profile