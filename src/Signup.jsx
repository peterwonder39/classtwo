import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const Signup = () => {
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [profilePicture, setProfilePicture] = useState('')
    const [allUsers, setAllUsers] = useState([])
    const navigate = useNavigate()
    const addUser = () => {
        let newUser = { firstName, lastName, email, password, profilePicture }

        // Save user to backend
        axios.post("http://localhost:3001/user/register", newUser)
            .then((res) => {
                console.log("Response:", res.data);
                alert("Signup successful! Please login.");

                // Save to local state for preview (optional)
                setAllUsers([...allUsers, newUser]);
                navigate("/signin");
            })
            .catch((err) => {
                console.error("Error:", err.response ? err.response.data : err);
                alert("Signup failed, try again.");
            });
    }
    return (
        <>
            <div className="container d-flex justify-content-center align-items-center min-vh-100">
                <div className="card shadow-lg p-4 rounded" style={{ maxWidth: "380px", width: "90%" }}>
                    <h1 className="text-center mb-4">Signup</h1>
                    <form>
                        <div className="mb-3">
                            <label className="form-label">First Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter your first name"
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Last Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter your last name"
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email address</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Enter your password"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        

                        <button
                            type="button"
                            className="btn btn-primary w-100"
                            onClick={addUser}
                        >
                            Signup
                        </button>
                    </form>
                </div>
            </div>
            

            <h1>All Users</h1>
            {allUsers.length === 0 ? <p>No users signed up yet.</p> : allUsers.map((user, index) => (
                <div key={index}>
                    <h2>{user.firstName} {user.lastName}</h2>
                    <p>Email: {user.email}</p>
                    <img src={user.profilePicture} alt="" width="100" />
                </div>
            ))}
        </>
    )
}

export default Signup