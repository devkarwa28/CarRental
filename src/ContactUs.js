import axios from "axios";
import React, { useState } from "react";

const ContactUs = () => {
  const [cName, setName] = useState("");
  const [cEmail, setEmail] = useState("");
  const [cMobile, setMobile] = useState("");
  const [cCity, setCity] = useState("");
  const [cMessage, setMessage] = useState("");
  const nameStatus = document.getElementById("nameStatus");
  const nameExp = /^[a-zA-Z]$/;

  const contactSubmit = (e) => {
    e.preventDefault();
    if(cName === ""){
        nameStatus.textContent = "Name Is Mandotory"
    }
    else{
        if(cName.match(nameExp)){
            nameStatus.textContent = ""
            
        }
        else{
            nameStatus.textContent = "Only Alphabets Are Allowed"
        }
    }
    axios
      .post(`http://localhost:4000/contactDetails`, {
        cName,
        cEmail,
        cMobile,
        cCity,
        cMessage,
      })
      .then(() => alert("Contact Form Submited Sucessfully"))
      .catch((err) => console.log(err));
  };

  return (
    <div className="contactus container-fluid px-0">
      <div className="container">
        <div className="row">
          <div className="col-6">
            <h1 className="text-center">Contact Us</h1>
            <form className="p-4 shadow" onSubmit={contactSubmit}>
              <input
                className="form-control mb-3"
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Your Name"
                name="cName"
              />
              <p id="nameStatus"></p>
              <input
                className="form-control mb-3"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your E-Mail"
                name="cEmail"
              />
              <p id="emailStatus"></p>
              <input
                className="form-control mb-3"
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Enter Mobile Number"
                name="cMobile"
              />
              <p id="mobileStatus"></p>
              <input
                className="form-control mb-3"
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter Your City"
                name="cCity"
              />
              <textarea
                className="form-control mb-3"
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter Your Message"
                rows={6}
                name="cMessage"
              ></textarea>
              <input
                type="submit"
                className="btn btn-primary m-auto"
                value="Send"
              />
            </form>
          </div>
          <div className="col-6">
            <h1 className="mb-4">Our Location</h1>
            <iframe
              className="w-100"
              height={450}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15228.50117070905!2d78.4368509871582!3d17.4057738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9741852c2aab%3A0xb6c480e25cce9827!2sRent%20a%20Car%20in%20Hyderabad!5e0!3m2!1sen!2sin!4v1739827204617!5m2!1sen!2sin"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
