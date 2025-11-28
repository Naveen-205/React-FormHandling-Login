import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


const Login = () => {
  const [input, setInput] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      savedUser.email === input.email &&
      savedUser.password === input.password
    ) {
      localStorage.setItem("loggedin", true);
      navigate("/home");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input type="email" name="email" placeholder="Enter Email" onChange={handleChange} />
          <input type="password" name="password" placeholder="Enter Password" onChange={handleChange} />

          <button type="submit" className="primary-btn">Login</button>
        </form>

        <p>
          Don’t have an account?
          <Link to="/register" className="link"> Signup </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
