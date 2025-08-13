import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageBanner, RequestQuoteSection } from '../components/Sections';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from '../components/Icons';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would handle form submission here (e.g., API call)
    console.log('Form submitted:', formData);
    setStatus('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <>
      <PageBanner title="Contact Us" imageUrl="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=1470&auto=format&fit=crop" />

      <motion.section 
        className="py-20 lg:py-32 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{once: true}}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-lg font-semibold text-sky-600 uppercase tracking-wider">Get in Touch</h3>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-slate-900">Reach Out to Us</h2>
            <p className="mt-4 text-slate-600">Have a question, need a quote, or simply want to learn more about our services? Our team is here to assist you.</p>
          </div>

          <div className="mt-16 grid lg:grid-cols-2 gap-16 items-start">
            {/* Contact Information */}
            <motion.div 
                className="space-y-8 bg-slate-50 p-8 rounded-lg shadow-lg"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
              <div>
                <h4 className="text-xl font-bold text-slate-800 flex items-center mb-3">
                  <MapPinIcon className="w-6 h-6 mr-3 text-sky-600 flex-shrink-0" />
                  Our Location
                </h4>
                <p className="text-slate-600">House 100, Road 02, Block B, Niketan, Gulshan 1, Dhaka 1212, Bangladesh.</p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-800 flex items-center mb-3">
                  <PhoneIcon className="w-6 h-6 mr-3 text-sky-600 flex-shrink-0" />
                  Call Us
                </h4>
                <p className="text-slate-600">+8801932-841804</p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-800 flex items-center mb-3">
                  <MailIcon className="w-6 h-6 mr-3 text-sky-600 flex-shrink-0" />
                  Mail Us
                </h4>
                <p className="text-slate-600">info@edenbaybd.com</p>
              </div>
               <div>
                <h4 className="text-xl font-bold text-slate-800 flex items-center mb-3">
                  <ClockIcon className="w-6 h-6 mr-3 text-sky-600 flex-shrink-0" />
                  Working Hours
                </h4>
                <p className="text-slate-600">Mon - Sat: 9:00 - 18:00</p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
                className="bg-slate-50 p-8 rounded-lg shadow-lg"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="sr-only">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 transition-shadow"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 transition-shadow"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="sr-only">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject"
                    required
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 transition-shadow"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">Your Message</label>
                  <textarea
                    name="message"
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    required
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 transition-shadow"
                  ></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full px-6 py-4 bg-sky-600 text-white font-semibold rounded-md hover:bg-sky-700 transition-colors duration-300">
                    Submit Now
                  </button>
                </div>
                {status && <p className="text-center text-green-600 mt-4 animate-fade-in">{status}</p>}
              </form>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <RequestQuoteSection imageUrl="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1470&auto=format&fit=crop" />
    </>
  );
};

export default ContactPage;