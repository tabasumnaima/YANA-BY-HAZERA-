import React from 'react';

/**
 * Return Policy Page
 * 
 * Converted from return-policy.html.
 */
const ReturnPolicy = () => {
    return (
        <section className="max-w-4xl mx-auto font-serif px-6 py-16 text-gray-700">
            {/* Heading */}
            <h1 className="text-5xl mb-8">Return Policy</h1>

            <p className="leading-loose mb-6">
                We want you to be completely happy with your purchase. If for any reason you're not satisfied with
                your product, we offer a straightforward return process. Please read our returns policy below:
            </p>

            <h2 className="font-bold text-slate-700 mb-4">Eligibility for Returns</h2>
            <ul className="list-disc list-inside mb-6 space-y-2">
                <li>You may return your product within 14 days from the date of receiving the product, provided your order was shipped within the UK.</li>
                <li>The product must be unused, unworn, and in its original condition.</li>
                <li>The original tags must still be attached and not damaged or tampered with. If the tag is removed, returns will strictly not be accepted for hygiene and safety reasons.</li>
                <li>For hygienic reasons, we cannot accept returns on products that have been worn, washed, or damaged.</li>
            </ul>

            <h2 className="font-bold text-slate-700 mb-4">How to Return</h2>
            <ul className="list-decimal list-inside mb-6 space-y-4">
                <li><span className="font-bold">Contact Us:</span> Reach out to our customer service team at info@yanabyhazera.com with your order number and reason for return.</li>
                <li><span className="font-bold">Return Authorisation:</span> Our team will provide you with a Return Authorisation if applicable and further instructions on how to return the item.</li>
                <li><span className="font-bold">Return labels:</span> Return labels are the responsibility of the customer.</li>
                <li><span className="font-bold">Ship the Item:</span> Carefully pack the product in its original packaging, and ship it to the address provided by our team. Return shipping costs are the responsibility of the customer.</li>
            </ul>

            <h2 className="font-bold text-slate-700 mb-4">Return Processing Fee</h2>
            <ul className="mb-6 space-y-2">
                <li>Please note that a £1.39 processing fee will be deducted from all approved return refunds (unless the item was received in error or defected).</li>
                <li>This fee covers the processing and administrative costs associated with handling returned items.</li>
                <li>We appreciate your understanding and encourage customers to review product details carefully before making a purchase.</li>
            </ul>

            <h2 className="font-bold text-slate-700 mb-4">14-Day Return Window After Authorisation</h2>
            <div className="mb-6 space-y-4">
                <p>Once a return has been authorised by our team, customers have <span className="font-semibold">14 calendar days</span> from the date of authorisation to return the item(s) to us.</p>
                <p>To ensure timely and successful processing of your return, you <span className="font-semibold">must:</span></p>
                <ol className="list-decimal list-inside space-y-2">
                    <li>Ship the return within <span className="font-semibold">14 days</span> of receiving the return authorisation.</li>
                    <li>Provide <span className="font-semibold">proof of return</span> within that period by sending a <span className="font-semibold">tracking number</span> to our customer support team.</li>
                </ol>
                <p>If we do not receive tracking information within 14 days, the return authorisation will be considered void and the return may no longer be accepted.</p>
            </div>

            <h2 className="font-bold text-slate-700 mb-4">Refunds</h2>
            <ul className="list-disc list-inside mb-6 space-y-2">
                <li>Once we receive the returned product and confirm it meets our return criteria (including the tag still being attached), a refund will be issued to your original payment method within 7-10 business days.</li>
                <li>Please note that original shipping fees are non-refundable.</li>
                <li>Please note that a £1.39 processing fee will be deducted from all approved, non faulty returns to cover administrative costs. This fee does not apply to faulty, incorrect or misdescribed items.</li>
            </ul>

            <h2 className="font-bold text-slate-700 mb-4">Exchanges</h2>
            <p className="mb-6">At this time, we do not offer exchanges. If you have ordered the incorrect size, we recommend placing a new order for the correct size and returning the original item following our returns process.</p>

            <h2 className="font-bold text-slate-700 mb-4">Exclusions</h2>
            <ul className="mb-6 space-y-4">
                <li>Please note that we do not accept international returns at this time.</li>
                <li>All sales made and shipped outside of the United Kingdom are final. We are unable to accommodate return requests or exchanges for international orders due to shipping logistics, customs regulations, and associated costs.</li>
                <li>We recommend reviewing all product details, sizing guides, and order information carefully before placing an international order.</li>
            </ul>

            <h2 className="font-bold text-slate-700 mb-4">Cancellations</h2>
            <p className="mb-6">Once an order is placed, we may not be able to cancel it before shipping due to system automation. However, if you need to make changes to your order, such as adjusting a size, please email us within 1 day of placing your order at <span className="font-bold">info@yanabyhazera.com</span>, and we will do our best to assist.</p>

            <h2 className="font-bold text-slate-700 mb-4">Liability Disclaimer</h2>
            <p className="mb-6">We cannot be held responsible for any delays, loss, or damage caused by courier services while items are in transit. Should any issues arise during transit, we advise customers to contact the courier service directly to resolve the matter. By purchasing from us, you acknowledge that we do not provide transit insurance and cannot be held responsible for goods lost or damaged during shipping.</p>

            <h2 className="font-bold text-slate-700 mb-4">Other Enquires</h2>
            <div className="space-y-4">
                <p>YANA hand-packs each item with care and thoroughly inspects every piece to ensure it meets our quality standards before it is sent out. While we ensure the highest standards of quality before dispatch, we are not liable for any damage incurred once the item has been delivered to the customer, including damages that may occur if the item is tried on.</p>
                <p>However, if your product is damaged or defective upon arrival, please contact us within 7 days of receiving the item. After inspection, we will offer a replacement or a full refund if the criteria is met.</p>
                <p>For any further assistance, please don’t hesitate to contact us at <span className="font-bold">info@yanabyhazera.com.</span> We are here to help!</p>
            </div>
        </section>
    );
};

export default ReturnPolicy;
