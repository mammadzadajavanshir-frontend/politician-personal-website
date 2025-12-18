import React, { useEffect } from 'react';

const PrivacyPolicy = () => {

    // Scroll to top when page opens
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[#f8f9fa] py-12 px-4 sm:px-6 lg:px-8 font-sans animate-fadeIn">
            <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">

                {/* Header */}
                <div className="bg-gray-900 px-8 py-10 text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-white tracking-wide font-tangerine">
                        Privacy Policy
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm uppercase tracking-widest">
                        Last Updated: December 18, 2025
                    </p>
                </div>

                {/* Content */}
                <div className="px-8 py-10 space-y-8 text-gray-700 leading-relaxed">

                    {/* Introduction */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">1. Introduction</h2>
                        <p className="mb-4">
                            Welcome to the official website of <strong>Razi Nurullayev</strong> / <strong>Milli Cəbhə Partiyası</strong> ("we," "our," or "us").
                            We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this policy,
                            or our practices with regards to your personal information, please contact us.
                        </p>
                        <p>
                            When you visit our website and subscribe to our newsletter, you trust us with your personal information. We take your privacy very seriously.
                        </p>
                    </section>

                    {/* Information We Collect */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">2. Information We Collect</h2>
                        <p className="mb-4">
                            We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our activities.
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Email Addresses:</strong> Collected when you sign up for our newsletter.</li>
                            <li><strong>Usage Data:</strong> We may collect anonymous information about how you interact with our website to improve user experience.</li>
                            <li><strong>Local Storage:</strong> We use your browser's local storage to remember if you have already subscribed or dismissed our popup, ensuring a smooth browsing experience.</li>
                        </ul>
                    </section>

                    {/* How We Use Information */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">3. How We Use Your Information</h2>
                        <p className="mb-4">We use the information we collect or receive:</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>To send you administrative information.</li>
                            <li>To send you marketing and promotional communications (specifically our newsletter).</li>
                            <li>To protect our services (spam prevention).</li>
                        </ul>
                    </section>

                    {/* Third Party Services */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">4. Third-Party Services</h2>
                        <p className="mb-4">
                            We utilize <strong>Google Firebase</strong> to securely store and manage our subscriber database.
                            By using our service, you acknowledge and agree that your data will be transferred to and stored by Google in accordance with their strict privacy standards and security protocols.
                        </p>
                    </section>

                    {/* User Rights */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">5. Your Rights</h2>
                        <p className="mb-4">
                            Depending on your location, you may have the following rights regarding your data:
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>The right to request access to and obtain a copy of your personal information.</li>
                            <li>The right to request rectification or erasure (unsubscribe).</li>
                            <li>The right to restrict the processing of your personal information.</li>
                        </ul>
                        <p className="mt-4 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <strong>To Unsubscribe:</strong> You may unsubscribe from our marketing email list at any time by clicking on the unsubscribe link in the emails that we send or by contacting us directly.
                        </p>
                    </section>

                    {/* Contact */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">6. Contact Us</h2>
                        <p>
                            If you have questions or comments about this policy, you may email us at:
                        </p>
                        <a href="mailto:info@mcp.az" className="inline-block mt-2 text-blue-600 hover:text-blue-800 font-medium transition-colors">
                            info@mcp.az
                        </a>
                        {/* Replace with actual email */}
                    </section>

                </div>

                {/* Footer of the card */}
                <div className="bg-gray-50 px-8 py-6 border-t border-gray-200 text-center">
                    <a href="/" className="text-sm text-gray-500 hover:text-gray-900 font-medium transition-colors">
                        ← Return to Home
                    </a>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;