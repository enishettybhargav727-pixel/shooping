import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./register.css";

const Register = () => {
  const [userid, setuserid] = useState("");
  const [password, setpassword] = useState("");
  const [issign, setsign] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const URL = import.meta.env.VITE_APP_Register;

  const navigate = useNavigate();

  function toggle() {
    setsign(!issign);
  }

  async function loginUser() {
    try {
      const res = await fetch(URL + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: userid, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsLoggedIn(true);
        navigate("/products");
      } else {
        setIsLoggedIn(false);
        alert("Login failed: " + (data.message || data.error || "Invalid credentials"));
      }
    } catch (err) {
      alert(err.message || "Network error");
    }
  }

  async function registerUser() {
    try {
      const res = await fetch(URL + "/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: userid, password }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Registration successful");
      } else {
        alert("Registration failed: " + (data.message || data.error));
      }
    } catch (err) {
      alert(err.message || "Network error");
    }
  }

  async function handleLogout() {
    try {
      const res = await fetch(URL + "/logout", {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message || "Logged out");
        setuserid("");
        setpassword("");
        setIsLoggedIn(false);
        setsign(true);
      } else {
        alert(data.message || "Logout failed");
      }
    } catch (err) {
      alert(err.message || "Logout network error");
    }
  }

  async function submit(e) {
    e.preventDefault();
    if (issign) {
      await loginUser();
    } else {
      await registerUser();
    }
  }

  return (
    <div id="page">
      <div id="box">

        <div className="logo">
          <div>
          </div>
        </div>

     

        <div className="divider">{issign ? "login" : "register"}</div>

        {!issign && (
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input type="text" placeholder="please Enter you Name" />
          </div>
        )}

        <div className="input-group">
          <label className="input-label">Email</label>
          <input
            type="text"
            placeholder="you@example.com"
            value={userid}
            onChange={(e) => setuserid(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label className="input-label">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
          />
        </div>

        <div className="btn-row">
          <button id="btn" onClick={submit}>
            {issign ? "Sign In" : "Sign Up"}
          </button>
          {isLoggedIn && (
            <button id="btn" className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>

        <p className="toggle-link" onClick={toggle}>
          {issign
            ? "Don't have an account? Sign up"
            : "Already have an account? Sign in"}
        </p>

      </div>
    </div>
  );
};

export default Register;