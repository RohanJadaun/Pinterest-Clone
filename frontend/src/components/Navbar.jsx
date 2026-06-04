import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";


import {
  FaHome,
  FaPlus,
  FaSignOutAlt,
} from "react-icons/fa";



function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

 return (
  <nav>
    <div>
      <Link to="/home">
        <FaHome /> Home
      </Link>

      <Link to="/create-pin">
        <FaPlus /> Create Pin
      </Link>

      <Link to="/profile">
         Profile
    </Link>
    </div>

    <button onClick={handleLogout}>
      <FaSignOutAlt /> Logout
    </button>
  </nav>
);
}

export default Navbar;