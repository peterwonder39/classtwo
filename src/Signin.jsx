import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signin = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const loginUser = () => {
        const oldUser = { email, password }
        axios.post("http://localhost:3001/user/login", oldUser)
            .then((res) => {
                console.log("Response:", res.data);

                if (res.data.message === "Login successful") {
                    alert("Welcome back!");
                    localStorage.token = res.data.user.token
                    // Redirect only when confirmed
                    navigate("/");
                } else {
                    alert(res.data.message || "Invalid credentials");
                }
            })
            .catch((err) => {
                console.error("Error:", err.response ? err.response.data : err);
                alert("Login failed. Please check your email or password.");
            })
    }
    return (
        <>
            <div className="container d-flex justify-content-center align-items-center min-vh-100">
                <div className="card shadow-lg p-4 rounded" style={{ maxWidth: "350px", width: "100%" }}>
                    <h1 className="text-center mb-4">Signin</h1>
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Email address</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                                onChange={(e) => setEmail(e.target.value)}
                                name="email"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Enter your password"
                                onChange={(e) => setPassword(e.target.value)}
                                name="password"
                            />
                        </div>

                        <button
                            type="button"
                            className="btn btn-primary w-100"
                            onClick={loginUser}
                        >
                            Signin
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Signin