import { useState } from 'react';
import Icon from '../components/Icons.jsx';
import { MESSAGES_KEY } from '../utils/storage.js';

const emptyMessage = { name: '', email: '', message: '' };

function Contact() {
  const [form, setForm] = useState(emptyMessage);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    if (form.name.trim().length < 2) found.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) found.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) found.message = 'Message must be at least 10 characters.';
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // No backend: keep the message in localStorage so the form really "does" something.
    const saved = JSON.parse(localStorage.getItem(MESSAGES_KEY) || '[]');
    saved.push({ ...form, date: new Date().toISOString() });
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(saved));
    setForm(emptyMessage);
    setSent(true);
  };

  return (
    <div className="page">
      <h1 className="page-title">Contact Us</h1>
      <p className="page-sub">Have a question or feedback? Send us a message.</p>

      <div className="contact-grid">
        <form className="card form" onSubmit={handleSubmit} noValidate>
          {sent && <div className="success-box" role="status">Thank you! Your message has been sent.</div>}
          <div className="field">
            <label htmlFor="c-name">Your Name</label>
            <input id="c-name" name="name" type="text" value={form.name} onChange={handleChange} />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="c-email">Your Email</label>
            <input id="c-email" name="email" type="email" value={form.email} onChange={handleChange} />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="c-message">Message</label>
            <textarea id="c-message" name="message" rows="5" value={form.message} onChange={handleChange} />
            {errors.message && <span className="error">{errors.message}</span>}
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Send Message</button>
          </div>
        </form>

        <div className="card info-card">
          <h2>Get in touch</h2>
          <p><Icon name="mail" size={16} /> support@studenthub.example</p>
          <p><Icon name="phone" size={16} /> +92 300 0000000</p>
          <p><Icon name="pin" size={16} /> Department of Computer Science, Islamabad</p>
          <p className="muted">Office hours: Monday to Friday, 9:00 am to 4:00 pm</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
