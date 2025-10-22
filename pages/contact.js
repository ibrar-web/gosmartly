import { useState } from 'react';
import SEO from '@/components/SEO';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: Implement form submission
    // - Connect to email service (SendGrid, Mailgun, etc.)
    // - Add form validation
    // - Add error handling
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with the GoSmartly team. We'd love to hear from you!"
        canonical="https://gosmartly.com/contact"
      />

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-blue-100">
            Have a question or suggestion? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>

            {submitted && (
              <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6">
                Thank you for your message! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="your@email.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="What is this about?"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Your message..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-primary w-full">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>

            <div className="space-y-8">
              {/* Email */}
              <div className="card">
                <h3 className="text-xl font-bold mb-2">📧 Email</h3>
                <p className="text-gray-600">
                  <a href="mailto:hello@gosmartly.com" className="text-blue-600 hover:text-blue-800">
                    hello@gosmartly.com
                  </a>
                </p>
              </div>

              {/* Social Media */}
              <div className="card">
                <h3 className="text-xl font-bold mb-4">🤝 Follow Us</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold">
                    Twitter
                  </a>
                  <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold">
                    LinkedIn
                  </a>
                  <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold">
                    GitHub
                  </a>
                </div>
              </div>

              {/* FAQ */}
              <div className="card">
                <h3 className="text-xl font-bold mb-2">❓ FAQ</h3>
                <p className="text-gray-600 mb-4">
                  Check our FAQ section for common questions and answers.
                </p>
                <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold">
                  View FAQ →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

