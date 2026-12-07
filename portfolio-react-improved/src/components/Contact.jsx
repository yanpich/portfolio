import { useState } from 'react';
import { profile, socialLinks } from '../data.js';
import Reveal from './Reveal.jsx';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please fill in all required fields.');
      return;
    }
    if (!emailPattern.test(form.email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    try {
      // Replace with a real endpoint (e.g. Formspree, EmailJS, or your own API).
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus('success');
      setFeedback("Message sent successfully! I'll get back to you soon.");
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback('Failed to send message. Please try again later.');
    }
  }

  return (
    <section id="contact">
      <div className="container contact-grid">
        <Reveal className="contact-info">
          <p className="eyebrow">contact</p>
          <h2>Let&apos;s connect</h2>
          <div className="contact-info__item">
            <PhoneIcon /> <span>{profile.phone}</span>
          </div>
          <div className="contact-info__item">
            <MailIcon /> <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <div className="contact-info__item">
            <PinIcon /> <span>{profile.location}</span>
          </div>
          <div className="contact-info__socials">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <SocialIcon kind={s.icon} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal as="form" className="contact-form" delay={120} onSubmit={handleSubmit} noValidate>
          <h3>Send a message</h3>
          <div className="form-group">
            <input type="text" placeholder="Your name" value={form.name} onChange={update('name')} required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your email" value={form.email} onChange={update('email')} required />
          </div>
          <div className="form-group">
            <input type="text" placeholder="Subject" value={form.subject} onChange={update('subject')} />
          </div>
          <div className="form-group">
            <textarea rows="5" placeholder="Your message..." value={form.message} onChange={update('message')} required />
          </div>
          <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? <span className="spinner" /> : <SendIcon />}
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
          {feedback && (
            <p className={`form-feedback form-feedback--${status}`}>{feedback}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z" /></svg>;
}
function MailIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
}
function PinIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" /><circle cx="12" cy="10" r="2.4" /></svg>;
}
function SendIcon() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m3 11 18-8-8 18-2.5-7.5L3 11Z" strokeLinejoin="round" /></svg>;
}

export function SocialIcon({ kind }) {
  if (kind === 'github') {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55v-1.94c-3.2.7-3.88-1.54-3.88-1.54-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.6.24 2.77.12 3.06.74.8 1.18 1.83 1.18 3.09 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.07.78 2.16v3.2c0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" /></svg>;
  }
  if (kind === 'linkedin') {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>;
  }
  if (kind === 'facebook') {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.7-1.6h1.8V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.8v8h3.2Z" /></svg>;
  }
  if (kind === 'tiktok') {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.7 3c.3 1.7 1.3 2.8 3 3v3.1a7.3 7.3 0 0 1-3-.9v6.1a5.7 5.7 0 1 1-5-5.7v3.2a2.6 2.6 0 1 0 1.8 2.5V3h3.2Z" /></svg>;
  }
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 4.9a8.4 8.4 0 0 1-2.36.65 4.1 4.1 0 0 0 1.8-2.27 8.3 8.3 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.74A11.6 11.6 0 0 1 4.4 3.7a4.1 4.1 0 0 0 1.27 5.47 4 4 0 0 1-1.86-.51v.05A4.1 4.1 0 0 0 7.1 12.7a4.1 4.1 0 0 1-1.85.07 4.1 4.1 0 0 0 3.83 2.85A8.24 8.24 0 0 1 3 17.4a11.6 11.6 0 0 0 6.29 1.84c7.55 0 11.68-6.26 11.68-11.68l-.01-.53A8.3 8.3 0 0 0 23 4.9Z" /></svg>;
}
