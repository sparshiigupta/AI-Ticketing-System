import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignUp() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    const handleSignup = async (e) => {
        e.preventDefault();
        console.log(form);
        setLoading(true);
        try{
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/auth/signup`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                });
            
            const data = await response.json();
            if(response.ok){
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                navigate("/");
            }
            else{
                console.error("Error during sign up:", data.message);
                alert(data.message || "Error during sign up");
            }
        }catch(err){
            console.error("Error during sign up:", err);
        }finally{
            setLoading(false);
        }
    }

    return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-sm shadow-xl bg-base-100">
        <form onSubmit={handleSignup} className="card-body">
          <h2 className="card-title justify-center">Sign Up</h2>

          <input
            type="text"
            name="name"
            placeholder="Name"
            className="input input-bordered"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="input input-bordered"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="input input-bordered"
            value={form.password}
            onChange={handleChange}
            required
          />

          <div className="form-control mt-4">
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </div>
          <p className="text-sm text-center">
            Already have an account?{" "}
            <a href="/login" className="text-primary font-semibold">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
    );
}

export default SignUp;