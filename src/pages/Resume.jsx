import MasterLayout from "./layouts/MasterLayout"

const Resume = () => {
    return (
        <MasterLayout>

            <section className="resume section">
                <div className="container section-title" data-aos="fade-up">
                    <span className="subtitle">Resume</span>
                    <h2>Resume</h2>
                    <p>
                        Education is first stage for getting
                    </p>
                </div>

                <div className="container" data-aos="fade-up" data-aos-delay="100">
                    <div className="row gy-5">
                        <div className="col-lg-6">
                            <div className="experience-section">
                                <div className="section-header" data-aos="fade-right" data-aos-delay="200">
                                    <div className="header-content">
                                        <span className="section-badge">Experience</span>
                                        <h2>Professional Journey</h2>
                                        <p>
                                            I have already work many project in many company.
                                        </p>
                                    </div>
                                </div>

                                <div className="experience-cards">
                                    <div className="exp-card featured" data-aos="zoom-in" data-aos-delay="300">
                                        <div className="card-header">
                                            <div className="company-logo">
                                                <i className="bi bi-buildings"></i>
                                            </div>
                                            <div className="period-badge">Current</div>
                                        </div>
                                        <div className="card-body">
                                            <h3>PHP Laravel Developer</h3>
                                            <p className="company-name">Tekhubx Ltd</p>
                                            <span className="duration">1 Aug, 2023 - Present</span>
                                            <p className="description">
                                                Api development and work with every single
                                            </p>
                                            <div className="skills-tags">
                                                <span className="skill-tag">Leadership</span>
                                                <span className="skill-tag">Strategy</span>
                                                <span className="skill-tag">Innovation</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="exp-card" data-aos="zoom-in" data-aos-delay="350">
                                        <div className="card-header">
                                            <div className="company-logo">
                                                <i className="bi bi-laptop"></i>
                                            </div>
                                        </div>
                                        <div className="card-body">
                                            <h3>Junior PHP Laravel Developer</h3>
                                            <p className="company-name">Akaar IT Ltd</p>
                                            <span className="duration">2022 - 2023</span>
                                            <p className="description">
                                                Lead the development applications including E-commerce, POS, and VPN solutions, clean query, query optimize, business mode
                                            </p>
                                        </div>
                                    </div>

                                    <div className="exp-card" data-aos="zoom-in" data-aos-delay="400">
                                        <div className="card-header">
                                            <div className="company-logo">
                                                <i className="bi bi-palette"></i>
                                            </div>
                                        </div>
                                        <div className="card-body">
                                            <h3>Junior PHP Laravel Developer</h3>
                                            <p className="company-name">Arobil ltd</p>
                                            <span className="duration">2022 - 2023</span>
                                            <p className="description">Clean query, business model, existing site development, design, GitLab and GitHub</p>
                                        </div>
                                    </div>
                                    <div className="exp-card" data-aos="zoom-in" data-aos-delay="400">
                                        <div className="card-header">
                                            <div className="company-logo">
                                                <i className="bi bi-palette"></i>
                                            </div>
                                        </div>
                                        <div className="card-body">
                                            <h3>Internship as PHP Laravel Dev</h3>
                                            <p className="company-name">Projanmo IT Limited</p>
                                            <span className="duration">2021 - 2022</span>
                                            <p className="description">
                                                Learning php, Laravel, MVC pattern and others query, auth some design, and so on others & git
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="education-section">
                                <div className="section-header" data-aos="fade-left" data-aos-delay="200">
                                    <div className="header-content">
                                        <span className="section-badge">Education</span>
                                        <h2>Academic Background</h2>
                                        <p>
                                            The best way for skill development is learning and gain education.
                                        </p>
                                    </div>
                                </div>

                                <div className="education-timeline" data-aos="fade-left" data-aos-delay="300">
                                    <div className="timeline-track">
                                        <div className="timeline-item">
                                            <div className="timeline-marker">
                                                <i className="bi bi-mortarboard-fill"></i>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="education-meta">
                                                    <span className="year-range">4 April, 2020 - Present</span>
                                                    <span className="degree-level">Honours</span>
                                                </div>
                                                <h4>
                                                    Bachelor of Science
                                                </h4>
                                                <p className="institution">Govt. Bangla  College</p>
                                                <p className="description">
                                                    The department I love most is math. But after that not finish the and grow up the carrer on IT Section.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="timeline-item">
                                            <div className="timeline-marker">
                                                <i className="bi bi-book"></i>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="education-meta">
                                                    <span className="year-range">2011 - 2015</span>
                                                    <span className="degree-level">College Life</span>
                                                </div>
                                                <h4>Higher Secondary School Certificate</h4>
                                                <p className="institution">Bhawal Badre Alam Govt. College</p>
                                                <p className="description">
                                                    The department I love most is science.
                                                </p>
                                            </div>
                                        </div>
                                        <div className="timeline-item">
                                            <div className="timeline-marker">
                                                <i className="bi bi-book"></i>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="education-meta">
                                                    <span className="year-range">2015</span>
                                                    <span className="degree-level">School Life</span>
                                                </div>
                                                <h4>Secondary School Certificate</h4>
                                                <p className="institution">NBR International School</p>
                                                <p className="description">
                                                    Every person like school life. I am one of them.
                                                </p>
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

export default Resume;