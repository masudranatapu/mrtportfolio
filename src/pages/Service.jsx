import { Link } from "react-router-dom";
import MasterLayout from "./layouts/MasterLayout"

const Service = () => {
    return (
        <MasterLayout>
            <section className="services section">
                <div className="container section-title" data-aos="fade-up">
                    <span className="subtitle">Services</span>
                    <h2>Services</h2>
                    <p>
                        The work i already done for you. Those skill will be improve your bussiness boost.
                    </p>
                </div>


                <div className="container" data-aos="fade-up" data-aos-delay="100">

                    <div className="row gy-4">
                        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="100">
                            <div className="service-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-palette"></i>
                                </div>
                                <h4>Brand Identity</h4>
                                <p>Curabitur non nulla sit amet nisl tempus convallis quis ac lectus vivamus magna.</p>
                                <a href="" className="read-more">
                                    <span>Explore</span>
                                    <i className="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="200">
                            <div className="service-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-layout-text-window-reverse"></i>
                                </div>
                                <h4>UI/UX Design</h4>
                                <p>
                                    Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui donec rutrum.
                                </p>
                                <a href="" className="read-more">
                                    <span>Explore</span>
                                    <i className="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="300">
                            <div className="service-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-code-slash"></i>
                                </div>
                                <h4>Development</h4>
                                <p>Praesent sapien massa convallis a pellentesque nec egestas non nisi cras ornare arcu.</p>
                                <a href="" className="read-more">
                                    <span>Explore</span>
                                    <i className="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="400">
                            <div className="service-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-phone"></i>
                                </div>
                                <h4>Mobile Apps</h4>
                                <p>Vivamus suscipit tortor eget felis porttitor volutpat quisque velit nisi pretium ut lacinia.</p>
                                <a href="" className="read-more">
                                    <span>Explore</span>
                                    <i className="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="100">
                            <div className="service-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-megaphone"></i>
                                </div>
                                <h4>Digital Marketing</h4>
                                <p>Nulla porttitor accumsan tincidunt curabitur aliquet quam id dui posuere blandit mauris.</p>
                                <a href="" className="read-more">
                                    <span>Explore</span>
                                    <i className="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="200">
                            <div className="service-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-search"></i>
                                </div>
                                <h4>SEO Services</h4>
                                <p>Pellentesque in ipsum id orci porta dapibus donec sollicitudin molestie malesuada proin.</p>
                                <a href="" className="read-more">
                                    <span>Explore</span>
                                    <i className="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="300">
                            <div className="service-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-graph-up-arrow"></i>
                                </div>
                                <h4>Analytics</h4>
                                <p>Sed porttitor lectus nibh curabitur arcu erat accumsan id imperdiet et porttitor at sem.</p>
                                <a href="" className="read-more">
                                    <span>Explore</span>
                                    <i className="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="400">
                            <div className="service-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-shield-check"></i>
                                </div>
                                <h4>Security</h4>
                                <p>Vivamus magna justo lacinia eget consectetur sed convallis at tellus mauris blandit aliquet.</p>
                                <a href="" className="read-more">
                                    <span>Explore</span>
                                    <i className="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                    </div>

                    <div className="row mt-5">
                        <div className="col-12" data-aos="fade-up" data-aos-delay="200">
                            <div className="cta-box">
                                <div className="row align-items-center">
                                    <div className="col-lg-8">
                                        <h3>
                                            Shear your bussiness idea and make your website one of best.
                                        </h3>
                                        <p>
                                            This is one of best idea for us.
                                        </p>
                                    </div>
                                    <div className="col-lg-4 text-lg-end text-center">
                                        <Link to="/contact" className="cta-btn">
                                            Start A Meeting
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </section>
        </MasterLayout>
    )
}

export default Service;