import { Link } from "react-router-dom";
import MasterLayout from "./layouts/MasterLayout";
import homeLogo from '../assets/images/masudranatapu.jpg'
import masudCv from '../assets/file/ResumeofMasudRanaTapu.pdf'
import Header from './layouts/Header';

const About = () => {
    return (
        <MasterLayout>

            <section className="about section">
                <div className="container section-title" data-aos="fade-up">
                    <span className="subtitle">
                        About Me
                    </span>
                    <h2>About Me</h2>
                    <p>
                        Hi, I am masud rana tapu a software laravel full stack developer. I made your website to boost your bussiness.
                    </p>
                </div>

                <div className="container" data-aos="fade-up" data-aos-delay="100">

                    <div className="row gy-5">
                        <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="150">
                            <div className="profile-card">
                                <div className="profile-header">
                                    <div className="profile-avatar">
                                        <img src={homeLogo} className="img-fluid" alt="masudranatapu" />
                                        <div className="status-indicator"></div>
                                    </div>
                                    <h3>Masud Rana Tapu</h3>
                                    <span className="role">
                                        Full Stack Developer
                                    </span>
                                </div>

                                <div className="profile-stats">
                                    <div className="stat-item">
                                        <h4>50+</h4>
                                        <p>Projects</p>
                                    </div>
                                    <div className="stat-item">
                                        <h4>3</h4>
                                        <p>Years</p>
                                    </div>
                                </div>

                                <div className="profile-actions">
                                    <a href={masudCv} download className="btn-primary">
                                        <i className="bi bi-download"></i>
                                        Download CV
                                    </a>
                                    <Link to="/contact" className="btn-secondary">
                                        <i className="bi bi-envelope"></i>
                                        Contact
                                    </Link>
                                </div>

                                <div className="social-connect">
                                    <a href="https://x.com/masudranatapu" target='__blank'>
                                        <i className="bi bi-linkedin"></i>
                                    </a>
                                    <a href="https://www.facebook.com/masudranatapu.4321/" target='__blank'>
                                        <i className="bi bi-github"></i>
                                    </a>
                                    <a href="https://www.instagram.com/masudranatapu11/" target='__blank'>
                                        <i className="bi bi-twitter"></i>
                                    </a>
                                    <a href="https://www.linkedin.com/in/masudranatapu/" target='__blank'>
                                        <i className="bi bi-instagram"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-8" data-aos="fade-left" data-aos-delay="200">
                            <div className="content-wrapper">
                                <div className="bio-section">
                                    <div className="section-tag">About Me</div>
                                    <h2>
                                        Hi I am your masud rana tapu.
                                    </h2>
                                    <p>
                                        Most valuable developer for you.
                                    </p>
                                    <p>
                                        You must be know that. I am a nobody the world of coding.
                                    </p>
                                </div>

                                <div className="details-grid">
                                    <div className="detail-item" data-aos="fade-up" data-aos-delay="250">
                                        <i className="bi bi-briefcase"></i>
                                        <div className="detail-content">
                                            <span>Experience</span>
                                            <strong>3 Years</strong>
                                        </div>
                                    </div>

                                    <div className="detail-item" data-aos="fade-up" data-aos-delay="300">
                                        <i className="bi bi-mortarboard"></i>
                                        <div className="detail-content">
                                            <span>Degree</span>
                                            <strong>Master of Science (Running)</strong>
                                        </div>
                                    </div>

                                    <div className="detail-item" data-aos="fade-up" data-aos-delay="350">
                                        <i className="bi bi-geo-alt"></i>
                                        <div className="detail-content">
                                            <span>Based In</span>
                                            <strong>Dhaka, Bangladesh</strong>
                                        </div>
                                    </div>

                                    <div className="detail-item" data-aos="fade-up" data-aos-delay="100">
                                        <i className="bi bi-envelope"></i>
                                        <div className="detail-content">
                                            <span>Email</span>
                                            <strong>
                                                <a href="mailto:masudranatapu@gmail.com">
                                                    masudranatapu@gmail.com
                                                </a>
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="detail-item" data-aos="fade-up" data-aos-delay="150">
                                        <i className="bi bi-phone"></i>
                                        <div className="detail-content">
                                            <span>Phone</span>
                                            <strong>
                                                <a href="tel:+8801714387757">
                                                    +8801714387757
                                                </a>
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="detail-item" data-aos="fade-up" data-aos-delay="200">
                                        <i className="bi bi-calendar-check"></i>
                                        <div className="detail-content">
                                            <span>Availability</span>
                                            <strong>Open to Work</strong>
                                        </div>
                                    </div>
                                </div>

                                <div className="skills-showcase" data-aos="fade-up" data-aos-delay="250">
                                    <div className="section-tag">Core Skills</div>
                                    <h3>Technical Proficiency</h3>
                                    <div className="skills-list skills-animation">
                                        <div className="skill-item">
                                            <div className="skill-info">
                                                <span className="skill-name">PHP / Laravel</span>
                                                <span className="skill-percent">95%</span>
                                            </div>
                                            <div className="progress">
                                                <div className="progress-bar" role="progressbar" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100"></div>
                                            </div>
                                        </div>

                                        <div className="skill-item">
                                            <div className="skill-info">
                                                <span className="skill-name">ReactJS / VueJs</span>
                                                <span className="skill-percent">45%</span>
                                            </div>
                                            <div className="progress">
                                                <div className="progress-bar" role="progressbar" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100"></div>
                                            </div>
                                        </div>

                                        <div className="skill-item">
                                            <div className="skill-info">
                                                <span className="skill-name">HTML / CSS / Design</span>
                                                <span className="skill-percent">95%</span>
                                            </div>
                                            <div className="progress">
                                                <div className="progress-bar" role="progressbar" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100"></div>
                                            </div>
                                        </div>

                                        <div className="skill-item">
                                            <div className="skill-info">
                                                <span className="skill-name">MySQL</span>
                                                <span className="skill-percent">80%</span>
                                            </div>
                                            <div className="progress">
                                                <div className="progress-bar" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                                            </div>
                                        </div>

                                        <div className="skill-item">
                                            <div className="skill-info">
                                                <span className="skill-name">cPanel</span>
                                                <span className="skill-percent">75%</span>
                                            </div>
                                            <div className="progress">
                                                <div className="progress-bar" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"></div>
                                            </div>
                                        </div>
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

export default About;