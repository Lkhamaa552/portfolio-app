import { useState } from 'react';
import { profile } from '../data';

const EMPTY = { name: '', email: '', message: '' };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Please enter a valid email.';
  if (form.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  return errors;
}

// React-controlled form (Week 13 Mon). On submit it logs the data to the console.
function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    console.log('Contact form:', form);
    setSent(true);
    setForm(EMPTY);
  }

  return (
    <>
      <h1 className="page-title">Contact</h1>
      <div className="two-col">
        <section className="card">
          <h2>Get in touch</h2>
          <p>I am open to internships, study projects and collaboration.</p>
          <p>📧 <a href={'mailto:' + profile.email}>{profile.email}</a></p>
          <p>💻 <a href={profile.github} target="_blank" rel="noopener">github.com/Lkhamaa552</a></p>
        </section>

        <form className="card form" onSubmit={handleSubmit} noValidate>
          <h2>Send a message</h2>
          {sent && <p className="success" role="status">Thank you! Your message was logged to the console (F12).</p>}
          {['name', 'email', 'message'].map((field) => (
            <div key={field} className="field">
              <label htmlFor={field}>{field[0].toUpperCase() + field.slice(1)}</label>
              {field === 'message' ? (
                <textarea id={field} name={field} value={form[field]} onChange={handleChange} aria-invalid={!!errors[field]} />
              ) : (
                <input id={field} name={field} type={field === 'email' ? 'email' : 'text'} value={form[field]} onChange={handleChange} aria-invalid={!!errors[field]} />
              )}
              {errors[field] && <p className="err">{errors[field]}</p>}
            </div>
          ))}
          <button type="submit" className="btn primary">Send</button>
        </form>
      </div>
    </>
  );
}

export default Contact;