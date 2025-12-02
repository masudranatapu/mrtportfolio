
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-top">
                <div className="row gy-4">
                    <div className="col-lg-7 col-md-12 footer-about">
                        <Link to="/" className="logo d-flex align-items-center">
                            <span className="sitename">
                                M R T Dev
                            </span>
                        </Link>
                        <p style={{ textAlign: "justify" }}>
                            Masud Rana Tapu is a PHP Laravel Developer, bringing expertise in software and web application development. The background reflects a strong focus on software engineering, with a demonstrated ability to contribute to various development projects.
                        </p>
                        <div className="social-links d-flex mt-4">
                            <a href="https://x.com/masudranatapu" target='__blank'>
                                <i className="bi bi-twitter-x"></i>
                            </a>
                            <a href="https://www.facebook.com/masudranatapu.4321/" target='__blank'>
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="https://www.instagram.com/masudranatapu11/" target='__blank'>
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="https://www.linkedin.com/in/masudranatapu/" target='__blank'>
                                <i className="bi bi-linkedin"></i>
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-2 col-6 footer-links">
                        <h4>Useful Links</h4>
                        <ul>
                            <li>
                                <Link to="/">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/about">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link to="/service">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link to="/resume">
                                    Resume
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-12 footer-contact text-center text-md-start">
                        <h4>Contact Us</h4>
                        <p>Kashimpur Road</p>
                        <p>Konabari, Gazipur</p>
                        <p>Dhaka, Bangladesh</p>
                        <p className="mt-4">
                            <strong>
                                Phone:
                            </strong>
                            <a href='tel:+8801714387757'>
                                +8801714387757
                            </a>
                        </p>
                        <p>
                            <strong>
                                Email:
                            </strong>
                            <a href='mailto:masudrana.tapu1998@gmail.com'>
                                masudrana.tapu1998@gmail.com
                            </a>
                        </p>
                    </div>
                </div>
            </div>
            <div className="container copyright text-center mt-4">
                <p>
                    <span>
                        © 2025 Masud Rana Tapu
                    </span>
                    <strong className="px-1 sitename">
                        Software Developer
                    </strong>
                    <span>
                        All Rights Reserved
                    </span>
                </p>
                <div className="credits">
                    Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>
                </div>
            </div>
        </footer>
    )
}

export default Footer;