import React from 'react';

/**
 * Contact Us Page
 * 
 * Converted from contact-us.html.
 */
const ContactUs = () => {
    const faqs = [
        {
            question: "How long will my order take to arrive?",
            answer: "We aim to dispatch all orders within 1-2 business days. Visit our shipping policy page to see full details on delivery times."
        },
        {
            question: "Do you offer gift cards?",
            answer: "Yes, digital gift cards can be bought online and sent to the recipient via email."
        },
        {
            question: "Do you ship internationally?",
            answer: "Yes, shipping is available to numerous countries across the world. Refer to our shipping information page for specifics on rates and delivery times in your area."
        },
        {
            question: "What is your return policy?",
            answer: "Returns and exchanges accepted within 7 days of order receipt for unworn and undamaged products. Visit our return policy page for further details."
        },
        {
            question: "What is the difference between Classic and Mini?",
            answer: "This is subject to personal preference. Refer to our size guide for additional details on the specific measurements."
        },
        {
            question: "Does every hijab come with a matching under cap?",
            answer: "Yes, we provide matching under caps with all of our current modal hijabs at no extra cost."
        }
    ];

    return (
        <div className="font-serif">
            <img src="/contact-us-bg-image.webp" className="w-full h-auto" alt="Contact Us Background" />

            <div className="max-w-4xl mx-auto px-4 py-12">
                <p className="text-center mb-12 text-3xl">Any enquiries or feedback? Reach out, and we'll gladly assist.</p>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-16">
                    <div>
                        <input type="text" placeholder="Name" className="w-full border-b-2 border-gray-300 py-3 px-2 focus:outline-none focus:border-gray-800 transition-colors" />
                    </div>
                    <div>
                        <input type="email" placeholder="Email *" className="w-full border-b-2 border-gray-300 py-3 px-2 focus:outline-none focus:border-gray-800 transition-colors" required />
                    </div>
                    <div className="md:col-span-2">
                        <input type="tel" placeholder="Phone number" className="w-full border-b-2 border-gray-300 py-3 px-2 focus:outline-none focus:border-gray-800 transition-colors" />
                    </div>
                    <div className="md:col-span-2">
                        <textarea placeholder="Comment" className="w-full border-b-2 border-gray-300 py-3 px-2 focus:outline-none focus:border-gray-800 transition-colors min-h-[100px]"></textarea>
                    </div>
                    <div className="md:col-span-2 text-center md:text-left">
                        <button type="submit" className="bg-gray-800 text-white px-12 py-3 shadow-lg hover:bg-black transition-colors uppercase tracking-widest text-sm">
                            Send
                        </button>
                    </div>
                </form>

                <h2 className="text-2xl mb-8 border-b pb-4">Frequently Asked Questions</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-gray-50 p-8 rounded-lg">
                            <h3 className="text-lg mb-3">{faq.question}</h3>
                            <p className="text-gray-500 leading-relaxed text-sm">{faq.answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
