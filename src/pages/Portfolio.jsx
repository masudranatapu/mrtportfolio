import { Link } from "react-router-dom";
import projectOneImage from '../assets/portfolio/portfolio-1.webp'
import projectTwoImage from '../assets/portfolio/portfolio-2.webp'
import projectThreeImage from '../assets/portfolio/portfolio-3.webp'
import projectFourImage from '../assets/portfolio/portfolio-4.webp'
import projectFiveImage from '../assets/portfolio/portfolio-5.webp'
import projectSixImage from '../assets/portfolio/portfolio-6.webp'
import projectSevenImage from '../assets/portfolio/portfolio-7.webp'
import projectEightImage from '../assets/portfolio/portfolio-8.webp'
import projectNineImage from '../assets/portfolio/portfolio-9.webp'

const Portfolio = () => {

    return (
        <section className="portfolio section">
            <div className="container section-title" data-aos="fade-up">
                <h2>Portfolio</h2>
                <p>
                    The projects I work already.
                </p>
            </div>
            <div className="container" data-aos="fade-up" data-aos-delay="100">
                <div className="isotope-layout" data-layout="masonry" data-sort="original-order">
                    <div className="row gy-4 isotope-container" data-aos="fade-up" data-aos-delay="300">
                        <div className="col-lg-4 col-md-6 portfolio-item isotope-item ">
                            <div className="portfolio-card">
                                <div className="portfolio-image-container">
                                    <img src={projectOneImage} alt="Creative Project" className="img-fluid" loading="lazy" />
                                    <div className="portfolio-overlay">
                                        <div className="portfolio-info">
                                            <span className="project-category">Creative Design</span>
                                            <h4>Visual Identity System</h4>
                                        </div>
                                        <div className="portfolio-actions">
                                            <a href={projectOneImage} className="glightbox portfolio-link">
                                                <i className="bi bi-plus-lg"></i>
                                            </a>
                                            <a href="" className="portfolio-details">
                                                <i className="bi bi-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-meta">
                                    <div className="project-tags">
                                        <span className="tag">Branding</span>
                                        <span className="tag">Identity</span>
                                    </div>
                                    <div className="project-year">2024</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6 portfolio-item isotope-item ">
                            <div className="portfolio-card">
                                <div className="portfolio-image-container">
                                    <img src={projectTwoImage} alt="Digital Project" className="img-fluid" loading="lazy" />
                                    <div className="portfolio-overlay">
                                        <div className="portfolio-info">
                                            <span className="project-category">Digital Experience</span>
                                            <h4>Interactive Web Platform</h4>
                                        </div>
                                        <div className="portfolio-actions">
                                            <a href={projectTwoImage} className="glightbox portfolio-link">
                                                <i className="bi bi-plus-lg"></i>
                                            </a>
                                            <a href="" className="portfolio-details">
                                                <i className="bi bi-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-meta">
                                    <div className="project-tags">
                                        <span className="tag">Web Design</span>
                                        <span className="tag">Development</span>
                                    </div>
                                    <div className="project-year">2024</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6 portfolio-item isotope-item ">
                            <div className="portfolio-card">
                                <div className="portfolio-image-container">
                                    <img src={projectThreeImage} alt="Strategy Project" className="img-fluid" loading="lazy" />
                                    <div className="portfolio-overlay">
                                        <div className="portfolio-info">
                                            <span className="project-category">Brand Strategy</span>
                                            <h4>Market Positioning</h4>
                                        </div>
                                        <div className="portfolio-actions">
                                            <a href={projectThreeImage} className="glightbox portfolio-link">
                                                <i className="bi bi-plus-lg"></i>
                                            </a>
                                            <a href="" className="portfolio-details">
                                                <i className="bi bi-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-meta">
                                    <div className="project-tags">
                                        <span className="tag">Strategy</span>
                                        <span className="tag">Consulting</span>
                                    </div>
                                    <div className="project-year">2023</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6 portfolio-item isotope-item ">
                            <div className="portfolio-card">
                                <div className="portfolio-image-container">
                                    <img src={projectFourImage} alt="Development Project" className="img-fluid" loading="lazy" />
                                    <div className="portfolio-overlay">
                                        <div className="portfolio-info">
                                            <span className="project-category">Full Stack</span>
                                            <h4>Custom Application</h4>
                                        </div>
                                        <div className="portfolio-actions">
                                            <a href={projectFourImage} className="glightbox portfolio-link">
                                                <i className="bi bi-plus-lg"></i>
                                            </a>
                                            <a href="" className="portfolio-details">
                                                <i className="bi bi-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-meta">
                                    <div className="project-tags">
                                        <span className="tag">React</span>
                                        <span className="tag">Node.js</span>
                                    </div>
                                    <div className="project-year">2024</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6 portfolio-item isotope-item ">
                            <div className="portfolio-card">
                                <div className="portfolio-image-container">
                                    <img src={projectFiveImage} alt="Creative Project" className="img-fluid" loading="lazy" />
                                    <div className="portfolio-overlay">
                                        <div className="portfolio-info">
                                            <span className="project-category">Art Direction</span>
                                            <h4>Campaign Design</h4>
                                        </div>
                                        <div className="portfolio-actions">
                                            <a href={projectFiveImage} className="glightbox portfolio-link">
                                                <i className="bi bi-plus-lg"></i>
                                            </a>
                                            <a href="" className="portfolio-details">
                                                <i className="bi bi-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-meta">
                                    <div className="project-tags">
                                        <span className="tag">Creative</span>
                                        <span className="tag">Campaign</span>
                                    </div>
                                    <div className="project-year">2024</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6 portfolio-item isotope-item ">
                            <div className="portfolio-card">
                                <div className="portfolio-image-container">
                                    <img src={projectSixImage} alt="Digital Project" className="img-fluid" loading="lazy" />
                                    <div className="portfolio-overlay">
                                        <div className="portfolio-info">
                                            <span className="project-category">Digital Product</span>
                                            <h4>Mobile Experience</h4>
                                        </div>
                                        <div className="portfolio-actions">
                                            <a href={projectSixImage} className="glightbox portfolio-link">
                                                <i className="bi bi-plus-lg"></i>
                                            </a>
                                            <a href="" className="portfolio-details">
                                                <i className="bi bi-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-meta">
                                    <div className="project-tags">
                                        <span className="tag">Mobile</span>
                                        <span className="tag">UI/UX</span>
                                    </div>
                                    <div className="project-year">2023</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 portfolio-item isotope-item ">
                            <div className="portfolio-card">
                                <div className="portfolio-image-container">
                                    <img src={projectSevenImage} alt="Digital Project" className="img-fluid" loading="lazy" />
                                    <div className="portfolio-overlay">
                                        <div className="portfolio-info">
                                            <span className="project-category">Digital Product</span>
                                            <h4>Mobile Experience</h4>
                                        </div>
                                        <div className="portfolio-actions">
                                            <a href={projectSevenImage} className="glightbox portfolio-link">
                                                <i className="bi bi-plus-lg"></i>
                                            </a>
                                            <a href="" className="portfolio-details">
                                                <i className="bi bi-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-meta">
                                    <div className="project-tags">
                                        <span className="tag">Mobile</span>
                                        <span className="tag">UI/UX</span>
                                    </div>
                                    <div className="project-year">2023</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 portfolio-item isotope-item ">
                            <div className="portfolio-card">
                                <div className="portfolio-image-container">
                                    <img src={projectEightImage} alt="Digital Project" className="img-fluid" loading="lazy" />
                                    <div className="portfolio-overlay">
                                        <div className="portfolio-info">
                                            <span className="project-category">Digital Product</span>
                                            <h4>Mobile Experience</h4>
                                        </div>
                                        <div className="portfolio-actions">
                                            <a href={projectEightImage} className="glightbox portfolio-link">
                                                <i className="bi bi-plus-lg"></i>
                                            </a>
                                            <a href="" className="portfolio-details">
                                                <i className="bi bi-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-meta">
                                    <div className="project-tags">
                                        <span className="tag">Mobile</span>
                                        <span className="tag">UI/UX</span>
                                    </div>
                                    <div className="project-year">2023</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 portfolio-item isotope-item ">
                            <div className="portfolio-card">
                                <div className="portfolio-image-container">
                                    <img src={projectNineImage} alt="Digital Project" className="img-fluid" loading="lazy" />
                                    <div className="portfolio-overlay">
                                        <div className="portfolio-info">
                                            <span className="project-category">Digital Product</span>
                                            <h4>Mobile Experience</h4>
                                        </div>
                                        <div className="portfolio-actions">
                                            <a href={projectNineImage} className="glightbox portfolio-link">
                                                <i className="bi bi-plus-lg"></i>
                                            </a>
                                            <a href="" className="portfolio-details">
                                                <i className="bi bi-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-meta">
                                    <div className="project-tags">
                                        <span className="tag">Mobile</span>
                                        <span className="tag">UI/UX</span>
                                    </div>
                                    <div className="project-year">2023</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="portfolio-bottom" data-aos="fade-up" data-aos-delay="400">
                    <div className="row align-items-center">
                        <div className="col-lg-8">
                            <h3>Hi, I am your developer MRT Dev</h3>
                            <p>Do you have any bussiness? And you want to take it next label with your own Website</p>
                        </div>
                        <div className="col-lg-4 text-lg-end">
                            <Link to="contact" className="btn btn-accent">
                                Let's Work Together
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Portfolio;