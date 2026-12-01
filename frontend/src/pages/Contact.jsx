import React, { useState } from "react";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3050/api/contact", formData);

      if (res.data.success) {
        setStatus("✅ Message sent successfully!");
        setFormData({ email: "", subject: "", message: "" });
      }
    } catch (error) {
      setStatus("❌ Something went wrong. Try again!");
    }
  };

  return (
    <section className="md:min-h-screen">
      <div className="px-4 py-8 md:py-2 m-auto max-w-screen-md">
        <h2 className="heading text-center ">Contact Us</h2>
        <p className="mb-16 lg:mb-10 font-light text-center paragraph">
          Got any issue? Want to reach us? Let us know.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="form_label">Your Email</label>
            <input
              type="email"
              id="email"
              placeholder="example@gmail.com"
              className="form_input mt-1"
              onChange={handleChange}
              value={formData.email}
              required
            />
          </div>

          <div>
            <label htmlFor="subject" className="form_label">Subject</label>
            <input
              type="text"
              id="subject"
              placeholder="Let us know about how we can help you?"
              className="form_input mt-1"
              onChange={handleChange}
              value={formData.subject}
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="form_label">Your Message</label>
            <textarea
              id="message"
              rows="3"
              placeholder="Leave a message..."
              className="form_input mt-1"
              onChange={handleChange}
              value={formData.message}
              required
            ></textarea>
          </div>

          <button className="btn w-full my-4">Submit</button>

          {status && <p className="text-center text-green-600">{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
