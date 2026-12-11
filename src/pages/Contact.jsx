import { useState } from 'react';
import { Send, MapPin, FileText } from 'lucide-react';
import { developerProfile } from '../data/portfolioData';
import SectionHeader from '../components/common/SectionHeader';
import Reveal from '../components/common/Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section className="page-wrapper">
      <div className="container">
        <SectionHeader
          prefix="Contact"
          highlight="Me"
          subtitle="Have a frontend, React Native, or fullstack project in mind? Send a message below."
        />

        <div className="contact-layout">
          <Reveal delay={60}>
            <div className="info-card">
              <h3>Direct Details</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Available for frontend engineering roles, cross-platform React Native apps, and fullstack web development.
              </p>
              <ul className="info-list">
                <li>
                  <MapPin size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                  {developerProfile.location}
                </li>
                <li>
                  <FileText size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                  <a href={developerProfile.resumeUrl} download className="accent-gold">
                    Download Latest Resume (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form className="contact-form" onSubmit={handleSubmit}>
              {submitted && (
                <div className="alert-success fade-in-fast">
                  Thank you! Your message has been recorded. I will get back to you shortly.
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone No.</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="form-control"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Description</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  className="form-control"
                  placeholder="Enter the purpose of contact"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                <Send size={16} /> Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
