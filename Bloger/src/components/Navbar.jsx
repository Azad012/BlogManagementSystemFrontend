import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className=" bg-gray-900 text-white p-4 flex justify-between sticky top-0 z-50 ">
      <Link to="/ " className="font-bold text-xl">BlogApp</Link>
      <div className="flex gap-4 items-center">
        {isAuthenticated ? (
          <>
            <span>Hi, {user?.username}</span>
            <Link to="/profile" className="hover:text-blue-400">Profile</Link>
            <Link to="/create" className="hover:text-blue-400">New Post</Link>
            <button onClick={() => { logout(); navigate("/login"); }} className="bg-red-600 px-2 py-1 rounded hover:bg-red-700">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-blue-400">Login</Link>
            <Link to="/register" className="hover:text-blue-400">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
