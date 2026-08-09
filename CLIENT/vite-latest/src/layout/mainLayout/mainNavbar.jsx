import "./mainNavbar.scss";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../../context/themeContext";

const mainNavbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header>
      <nav>
        <div className="navbar_left">
          <p>
            <Link to={"/"}>Ecommerce</Link>
          </p>
        </div>
        <ul className="navbar_right">
          <li>
            <Link to={"/about"}>About</Link>
          </li>
          <li>
            <Link to={"/basket"}>
              <i class="fa-solid fa-cart-shopping"></i>
            </Link>
          </li>
          <li>
            <Link to={"/wishlist"}>
              <i class="fa-solid fa-heart"></i>
            </Link>
          </li>
          <li>
            <div onClick={toggleTheme}>
              {theme === "light" ? (
                <i className="fa-solid fa-sun"></i>
              ) : (
                <i className="fa-solid fa-moon"></i>
              )}
            </div>
          </li>
          <li className="auth"><Link to={"/register"}>qeydiyyatdan kec</Link></li>
          <li className="auth"><Link to={"/login"}>daxil ol</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default mainNavbar;
