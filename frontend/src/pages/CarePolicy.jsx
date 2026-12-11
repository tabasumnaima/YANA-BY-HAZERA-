import React from 'react';

/**
 * Care Policy Page
 * 
 * Converted from CARE-POLICY.HTML.
 */
const CarePolicy = () => {
    return (
        <section className="max-w-3xl leading-loose text-gray-600 font-serif mx-auto px-6 py-16">
            {/* Heading */}
            <h1 className="text-5xl text-left text-black mb-8">Care Instructions</h1>

            {/* Paragraphs */}
            <div className="text-lg mt-12 mb-6">
                <p className="mb-4">To keep your hijab looking and feeling its best, please follow these care tips:</p>
                <ul className="list-disc list-inside space-y-3">
                    <li>Hand wash only in cold water using a mild detergent.</li>
                    <li>Avoid bleach or any harsh chemicals.</li>
                    <li>Do not tumble dry — gently squeeze out excess water and lay flat or hang to air dry away from direct sunlight.</li>
                    <li>Do not use any pins, as they may cause damage or snagging — we recommend styling without pins or using magnetic alternatives.</li>
                    <li>To remove creases, use a steamer or a straightener on a low heat setting. Always test on a small section first and avoid prolonged contact.</li>
                </ul>
            </div>

            <div className="space-y-4">
                <p>Please note: We are not responsible for any damage caused by incorrect washing, the use of pins, improper care, or general wear and tear over time.</p>
                <p>With the right care, your modal hijab will stay soft, lightweight, and beautiful for every wear.</p>
            </div>
        </section>
    );
};

export default CarePolicy;
