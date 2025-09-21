import React, { useState } from 'react';

// A helper component for a loading spinner
const Spinner = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const Contact = () => {
    const [message, setMessage] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState(null);

    // --- Gemini API Call ---
    const handleGenerateMessage = async () => {
        setIsGenerating(true);
        setError(null);

        // The AI prompt uses your name for a personalized message.
        const userQuery = "You are a visitor on a developer's portfolio. Write a short, professional, and friendly message to the developer, Siddhesh Talawadekar. Express interest in their work on full-stack react + Java applications and inquire about their availability for a potential project. Keep it under 50 words.";


        const apiKey = "AIzaSyDKiWbezQRhzj1WmelBkMCeRJPxgR_j7p0"; 
        
        // This specific Gemini model is fast and has a generous free tier.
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
                setMessage(generatedText);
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

    return (
        <section id="contact" className="py-20 bg-gray-900 text-white">
            <div className="container mx-auto px-6 md:px-12">
                <div className="text-center">
                    <p className="text-red-500 font-semibold tracking-widest">HOW CAN I HELP YOU?</p>
                    <h2 className="text-4xl font-bold mt-2 mb-12">GET IN TOUCH</h2>
                </div>

                <div className="max-w-4xl mx-auto">
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input type="text" placeholder="Your Name" className="bg-gray-800 p-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500" />
                        <input type="email" placeholder="Your Email" className="bg-gray-800 p-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500" />
                        <div className="md:col-span-2">
                            <textarea
                                placeholder="Your Message"
                                rows="6"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full bg-gray-800 p-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                            ></textarea>
                             {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                        </div>
                        <div className="md:col-span-2 flex flex-col sm:flex-row justify-between items-center">
                            <button
                                type="button"
                                onClick={handleGenerateMessage}
                                disabled={isGenerating}
                                className="bg-gray-700 text-white py-3 px-6 rounded font-bold hover:bg-gray-600 transition-colors duration-300 flex items-center justify-center w-full sm:w-auto mb-4 sm:mb-0"
                            >
                                {isGenerating ? <Spinner /> : '✨ Generate Message with AI'}
                            </button>
                            <button type="submit" className="bg-red-500 text-white py-3 px-6 rounded font-bold hover:bg-red-600 transition-colors duration-300 w-full sm:w-auto">
                                SEND MESSAGE
                            </button>
                        </div>
                    </form>
                </div>
                
                 {/* UPDATED: Added contact info from your resume */}
                 <div className="text-center mt-16 text-gray-400">
                    <p className="mb-2">siddheshkt11@gmail.com</p>
                    <p>Pune, India</p>
                 </div>
            </div>
        </section>
    );
};

export default Contact;