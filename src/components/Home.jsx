import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("loggedin")) navigate("/");
  },[]);

  const logout = () => {
    localStorage.removeItem("loggedin");
    navigate("/");
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to Home</h1>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Home;
