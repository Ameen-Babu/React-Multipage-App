import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex space-x-6">
        <NavLink to="/" className={({ isActive }) => isActive ? "font-bold border-b-2 border-white" : "hover:opacity-80"}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "font-bold border-b-2 border-white" : "hover:opacity-80"}>
          About
        </NavLink>
        <NavLink to="/user" className={({ isActive }) => isActive ? "font-bold border-b-2 border-white" : "hover:opacity-80"}>
          User
        </NavLink>
      </div>
    </nav>
  );
}
