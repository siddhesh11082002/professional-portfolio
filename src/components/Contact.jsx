import React, { useState } from 'react';
import SectionHeader from './SectionHeader';
import emailjs from '@emailjs/browser';

// A helper component for a loading spinner
const Spinner = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateMessage = async () => {
    setIsGenerating(true);
    setError(null);

    const userQuery = "You are a visitor on a developer's portfolio. Write a short, professional, and friendly message to the developer, Siddhesh Talawadekar. Express interest in their work on full-stack react + Java applications and inquire about their availability for a potential project. Keep it under 50 words.";

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
    const payload = { contents: [{ parts: [{ text: userQuery }] }] };

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`API error: ${response.statusText}`);
      
      const result = await response.json();
      const generatedText = result.candidates?.[0]?.content?.parts?.[0]?.text;

      if (generatedText) {
        setFormData(prev => ({ ...prev, message: generatedText }));
      } else {
        throw new Error("Could not extract text from API response.");
      }
    } catch (err) {
      console.error("Gemini API call failed:", err);
      setError("Sorry, the AI assistant is currently unavailable.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      to_name: 'Siddhesh Talawadekar',
      message: formData.message,
    };

    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      templateParams,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then((response) => {
      console.log('SUCCESS!', response.status, response.text);
      setSuccess("Your message has been sent successfully!");
      setFormData({ name: '', email: '', message: '' });
    })
    .catch((err) => {
      console.error('FAILED...', err);
      setError("Failed to send message. Please try again later.");
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  };

  return (
    <section id="contact" className="py-20 bg-black text-white">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeader subtitle="HOW CAN I HELP YOU?" title="GET IN TOUCH" />

        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" 
              name="name" 
              placeholder="Your Name" 
              value={formData.name} 
              onChange={handleInputChange} 
              required 
              className="bg-gray-800 p-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500" 
            />
            <input 
              type="email" 
              name="email" 
              placeholder="Your Email" 
              value={formData.email} 
              onChange={handleInputChange} 
              required 
              className="bg-gray-800 p-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500" 
            />
            <div className="md:col-span-2">
              <textarea 
                name="message" 
                placeholder="Your Message" 
                rows="6" 
                value={formData.message} 
                onChange={handleInputChange} 
                required 
                className="w-full bg-gray-800 p-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
              ></textarea>
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
              {success && <p className="text-green-500 text-sm mt-2">{success}</p>}
            </div>
            <div className="md:col-span-2 flex flex-col sm:flex-row justify-between items-center">
              <button
                type="button"
                onClick={handleGenerateMessage}
                disabled={isGenerating}
                className="bg-gray-700 text-white py-3 px-6 rounded font-bold hover:bg-gray-600 transition-colors duration-300 flex items-center justify-center w-full sm:w-auto mb-4 sm:mb-0 disabled:opacity-50"
              >
                {isGenerating ? <Spinner /> : '✨ Generate with AI'}
              </button>
              <button 
                type="submit" 
                disabled={isSubmitting} 
                className="bg-red-500 text-white py-3 px-6 rounded font-bold hover:bg-red-600 transition-colors duration-300 flex items-center justify-center w-full sm:w-auto disabled:opacity-50"
              >
                {isSubmitting ? <Spinner /> : 'SEND MESSAGE'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;