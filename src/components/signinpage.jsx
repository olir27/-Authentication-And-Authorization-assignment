import { useState } from "react";
import { Link } from "react-router-dom"

export default function Signinpage(){
const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState({});
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    const handleSignIn = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!form.email) newErrors.email = "Email is required";
        if (!form.password) newErrors.password = "Password is required";
        if (Object.keys(newErrors).length > 0) {
            setError(newErrors);
            return;
        }
        setError({});
        alert(`Signed in as ${form.email}`);
        setForm({ email: "", password: "" });
    };
    return(
        <>
        <div className="body">
        <h1 style={{paddingTop:"200px"}}>AuthApp</h1>
        <p>Secure authentication with React Context</p>

        <div className="form">
            <h2>Welcome Back</h2>
            <p>Sign in your account to continue</p>
            <label className="email">Email</label><br></br>
            <input type="email" name="email" placeholder="Enter your email" style={{marginTop:"10px",marginBottom:"10px"}} value={form.email} onChange={handleChange}></input> 
            {error.email && <p className="error">{error.email}</p>}
             <br></br>
            <label >Password</label><br></br>
            <input type="password" name="password" placeholder="Enter your pasword" style={{marginTop:"10px",marginBottom:"20px"}} value={form.password} onChange={handleChange}></input>
            {error.password && <p className="error">{error.password}</p>}
            <br></br>
            <button onClick={handleSignIn} >Sign in</button>
            <p>Don't have an account?<Link to="/signup"> Sign up</Link></p>
           </div>
           </div>
           
        </>
    )
}