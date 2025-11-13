import { useState } from "react";

export default function Contact() {
  // State to store form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <>
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <label>Name:</label><br />
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        /><br /><br />

        <label>Email:</label><br />
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        /><br /><br />

        <label>Message:</label><br />
        <textarea
          name="message"
          placeholder="Your message..."
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea><br /><br />

        <button type="submit">Send Message</button>
      </form>
    </>
  );
}
