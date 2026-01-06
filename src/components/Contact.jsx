import { Link } from "react-router-dom";
import "../components/contact.css";
import profile from "../assets/profile.jpg";


function Contact() {
    return (
        <>
            <div className="head">
                <nav className="nav">
                    <Link to="/">Main</Link>
                    <Link to="/home">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

                <h1>This is Contact Page</h1>
            </div>

            <div className="contact-container">
                <div className="contact-card">

                    <div className="photo-section">
                        
                        <img src={profile} alt="Profile" />

                    </div>

                    <div className="info-section">
                        <p><span>ID Number:</span> 2500030162</p>
                        <p><span>Name:</span> Dheeraj Mani Kumar</p>
                        <p><span>Phone:</span> 9347457540</p>
                        <p><span>Email:</span> dheeraj@gmail.com</p>
                        <p><span>Address:</span> Vijayawada , Andhra Pradesh</p>
                        <p><span>Department:</span> CSE</p>
                        <p><span>College:</span>KL UNIVERSITY</p>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Contact;
