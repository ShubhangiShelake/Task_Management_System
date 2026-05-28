import { Link } from "react-router-dom";

function Navbar(){

return(

<nav className="bg-blue-600 text-white p-4 flex justify-between items-center">

<h2 className="text-2xl font-bold">
Task Management
</h2>

<div className="space-x-4">

<Link to="/" className="hover:text-yellow-300">
Home
</Link>

<Link to="/login" className="hover:text-yellow-300">
Login
</Link>

<Link to="/register" className="hover:text-yellow-300">
Register
</Link>

<Link to="/dashboard" className="hover:text-yellow-300">
Dashboard
</Link>

</div>

</nav>

)

}

export default Navbar;