import { Link,useNavigate } from "react-router-dom"
import { useState } from "react";
import details from "./details"
export default function Signuppage(){

    const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
    const [error, setError] = useState({});
    const navigate = useNavigate();
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    const handleSignUp = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!form.name) newErrors.name = "Name is required";
        if (!form.email) newErrors.email = "Email is required";
        if (!form.password) newErrors.password = "Password is required";
        if (!form.confirm) newErrors.confirm = " Please confirm your password ";
        if (Object.keys(newErrors).length > 0) {
            setError(newErrors);
              return;
        }
        setError({});
        navigate(`/details/${form.name}/${form.email}`);
    };

    return(
        <>
         <div className="body1">
        <div>
        <h1 style={{paddingTop:"100px"}}>AuthApp</h1>
        <p>Secure authentication with React Context</p>
        </div> 
        <div className="formm">
            <h2>Create Account</h2>
            <p>Sign up your account to continue</p>

            <label>Full name</label>
            <input type="text" placeholder="Enter your full name" className="name" name="name" value={form.name} onChange={handleChange}></input>
             {error.name && <p className="error">{error.name}</p>}

            <label className="email">Email</label><br></br>
            <input type="email" placeholder="Enter your email" style={{marginTop:"10px",marginBottom:"20px"}} name="email" value={form.email} onChange={handleChange}></input>
            {error.email && <p className="error">{error.email}</p>}
            <br></br>
            
            <label >Password</label><br></br>
            <input type="password" placeholder="Enter your pasword" style={{marginTop:"10px",marginBottom:"20px"}} name="password" value={form.password} onChange={handleChange}></input>
             {error.password && <p className="error">{error.password}</p>}
            <br></br>
            
            <label>Confirm Password</label>
            <input type="password" placeholder="Confirm your password" className="password" name="password" value={form.confirm} onChange={handleChange}></input>
             {error.confirm && <p className="error">{error.confirm}</p>}

            <button onClick={details}>Create Account</button>
            <p>Already have an account?<Link to="/signin"> Sign in</Link></p>
           </div>
        </div>
        </>
    )
}