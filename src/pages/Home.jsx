import MasterLayout from "./layouts/MasterLayout";
import homeLogo from '../assets/images/masudranatapu.jpg'
import Portfolio from "./Portfolio";

const Home = () => {
    return (
        <MasterLayout>
            <section className="hero section dark-background">

                <img src={homeLogo} alt="masudranatapu" />

                <div className="container" data-aos="fade-up" data-aos-delay="100">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 text-center">
                            <h2>
                                Hey, I'm Masud Rana Tapu
                            </h2>
                            <p>
                                I'm a nobody in the big world of coding.
                            </p>
                            <div className="social-links">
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
                    </div>
                </div>
            </section>
            <Portfolio />
        </MasterLayout>
    )
}

export default Home;