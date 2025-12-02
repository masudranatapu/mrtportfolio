import { useRef, useState } from "react";
import MasterLayout from "./layouts/MasterLayout";

const Contact = () => {

    const [isNameValid, setValidName] = useState(true);
    const [isEmailValid, setValidEmail] = useState(true);
    const [isSubjectValid, setValidSubject] = useState(true);
    const [isMessageValid, setValidMessage] = useState(true);
    const [isSubmitForm, setSubmitForm] = useState('');

    const name = useRef();
    const email = useRef();
    const subject = useRef();
    const message = useRef();

    const contactSubmit = (event) => {

        event.preventDefault();

        const nameValue = name.current.value;
        const emailValue = email.current.value;
        const subjectValue = subject.current.value;
        const messageValue = message.current.value;

        if (nameValue.trim().length === 0) {
            setValidName(false);
            return;
        } else {
            setValidName(true);
        }

        if (emailValue.trim().length === 0) {
            setValidEmail(false);
            return;
        } else {
            setValidEmail(true);
        }

        if (subjectValue.trim().length === 0) {
            setValidSubject(false);
            return;
        } else {
            setValidSubject(true);
        }

        if (messageValue.trim().length === 0) {
            setValidMessage(false);
            return;
        } else {
            setValidMessage(true);
        }

        setSubmitForm('Your contact successfully submit. (This is dummy form) Please sent email.');

        name.current.value = '';
        email.current.value = '';
        subject.current.value = '';
        message.current.value = '';
    }

    return (
        <MasterLayout>
            <section id="contact" className="contact section">

                <div className="container section-title" data-aos="fade-up">
                    <span className="subtitle">Contact</span>
                    <h2>Contact</h2>
                    <p>
                        I'm a PHP Laravel Developer, bringing expertise in software and web application development. The background reflects a strong focus on software engineering, with a demonstrated ability to contribute to various development projects.
                    </p>
                </div>
                <div className="container">
                    <div className="row gy-4">
                        <div className="col-lg-4">
                            <div className="info-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-geo-alt"></i>
                                </div>
                                <div>
                                    <h3>Address</h3>
                                    <p>
                                        Kashimpur Road, Konabari, Gazipur, Bangladesh
                                    </p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-telephone"></i>
                                </div>
                                <div>
                                    <h3>Call Me</h3>
                                    <p>
                                        <a href='tel:+8801714387757'>
                                            +8801714387757
                                        </a>
                                    </p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="icon-wrapper">
                                    <i className="bi bi-envelope"></i>
                                </div>
                                <div>
                                    <h3>Email Me</h3>
                                    <p>
                                        <a href='mailto:masudrana.tapu1998@gmail.com'>
                                            masudrana.tapu1998@gmail.com
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <form onSubmit={contactSubmit} method="post" className="php-email-form">
                                <div className="row gy-4">
                                    <div className="col-md-6">
                                        <input type="text" ref={name} className="form-control" placeholder="Your Name" />
                                        {!isNameValid && <span className="text-danger">The name field is required and need valid</span>}
                                    </div>
                                    <div className="col-md-6">
                                        <input type="email" className="form-control" ref={email} placeholder="Your Email" />
                                        {!isEmailValid && <span className="text-danger">The name field is required and need valid</span>}
                                    </div>

                                    <div className="col-md-12">
                                        <input type="text" className="form-control" ref={subject} placeholder="Subject" />
                                        {!isSubjectValid && <span className="text-danger">The name field is required and need valid</span>}
                                    </div>
                                    <div className="col-md-12">
                                        <textarea className="form-control" ref={message} rows="6" placeholder="Message"></textarea>
                                        {!isMessageValid && <span className="text-danger">The name field is required and need valid</span>}
                                    </div>
                                    <div className="col-md-12 text-center">
                                        <button type="submit">
                                            Send Message
                                        </button>
                                    </div>
                                </div>
                                {isSubmitForm && <span className="text-success">{isSubmitForm}</span>}
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </MasterLayout>
    )
}

export default Contact;