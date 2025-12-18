import { useState, useEffect } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase"; // Ensure this path is correct

const EmailPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false); // Compliance State
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // 1. Check if user has already subscribed
    const hasSubscribed = localStorage.getItem("newsletter_subscribed");

    // 2. If NOT subscribed, show popup after delay
    if (!hasSubscribed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 8000); // 8 seconds delay
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Validation
    if (!email) {
      setErrorMessage("Please enter your email.");
      return;
    }
    if (!agreed) {
      setErrorMessage("You must agree to the privacy policy.");
      return;
    }

    setStatus("loading");

    try {
      // Add to Firebase
      await addDoc(collection(db, "emails"), {
        email,
        agreedToPolicy: true,
        source: window.location.hostname,
        createdAt: new Date()
      });

      // Success Sequence
      setStatus("success");

      // IMPORTANT: Save to local storage so it never shows again
      localStorage.setItem("newsletter_subscribed", "true");

      // Close automatically after 2 seconds
      setTimeout(() => {
        setIsOpen(false);
      }, 2500);

    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    // Optional: If you want to snooze it for a session even if they didn't subscribe
    // sessionStorage.setItem("newsletter_snoozed", "true"); 
  };

  if (!isOpen && status !== "success") return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center px-4 transition-all duration-500 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
    >
      {/* Backdrop with Blur */}
      <div
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      {/* Card */}
      <div className={`relative bg-white w-full max-w-[420px] rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isOpen ? "translate-y-0 scale-100" : "translate-y-8 scale-95"
        }`}>

        {/* Top Decorative Bar */}
        <div className="h-2 w-full bg-gradient-to-r from-blue-600 to-indigo-600"></div>

        <div className="p-8">
          {status === "success" ? (
            // --- SUCCESS STATE ---
            <div className="text-center py-6 animate-fadeIn">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ✓
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">You're on the list!</h3>
              <p className="text-gray-500 text-sm">
                Thank you for subscribing. We won't bug you again.
              </p>
            </div>
          ) : (
            // --- FORM STATE ---
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">
                  Join the Inner Circle
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Get exclusive updates and insights. No spam, ever.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Input */}
                <div className="relative group">
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "loading"}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent block w-full p-3 transition-all outline-none"
                    required
                  />
                </div>

                {/* Legal / Privacy Checkbox (CRITICAL FOR NOT GETTING SUED) */}
                <div className="flex items-start gap-3">
                  <div className="flex items-center h-5">
                    <input
                      id="agreement"
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 cursor-pointer"
                    />
                  </div>
                  <label htmlFor="agreement" className="text-xs text-gray-500 text-left leading-snug select-none cursor-pointer">
                    I agree to the <a href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</a> and consent to receive updates.
                  </label>
                </div>

                {/* Error Message */}
                {errorMessage && (
                  <p className="text-red-500 text-xs text-center font-medium animate-pulse">
                    {errorMessage}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "loading" || !agreed}
                  className={`w-full text-white font-medium rounded-lg text-sm px-5 py-3 text-center transition-all duration-300 shadow-md ${agreed
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg hover:scale-[1.01]"
                      : "bg-gray-300 cursor-not-allowed"
                    }`}
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    "Subscribe Now"
                  )}
                </button>
              </form>

              {/* Dismiss Button */}
              <button
                onClick={handleClose}
                className="w-full mt-4 text-xs text-gray-400 hover:text-gray-600 transition-colors"
              >
                No thanks, I'll browse silently
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailPopup;