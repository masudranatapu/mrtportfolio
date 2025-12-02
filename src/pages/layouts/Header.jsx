import { NavLink, Link } from "react-router-dom";

const Header = () => {
    return (
        <>
            <header className="header d-flex align-items-center fixed-top">
                <div className="container-fluid container-xl position-relative d-flex align-items-center">
                    <NavLink to="/" className="logo d-flex align-items-center me-auto">
                        <h1 className="sitename">
                            M R T Dev
                        </h1>
                    </NavLink>
                    <nav id="navmenu" className="navmenu">
                        <ul>
                            <li>
                                <NavLink to="/">
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/about">
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/service">
                                    Services
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/resume">
                                    Resume
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/contact">
                                    Contact
                                </NavLink>
                            </li>
                        </ul>
                        <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
                    </nav>
                    <Link className="btn-getstarted" to="/contact">
                        Hear Me
                    </Link>
                </div>
            </header>
        </>
    )
}

export default Header;