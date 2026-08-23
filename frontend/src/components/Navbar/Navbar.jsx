import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                Vendsys
            </Link>

            <div className="navbar-links">
                <Link to="/products">
                    Products
                </Link>

                <span>Cart</span>
                <span>Orders</span>
                <span>Login</span>
            </div>
        </nav>
    );
}

export default Navbar;