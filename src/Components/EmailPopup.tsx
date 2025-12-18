import { useState, useEffect } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";


const EmailPopup = () => {
  const [open, setOpen] = useState(false); 
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 9000); 
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Введите email");
      return;
    }

    try {
      await addDoc(collection(db, "emails"), { email, createdAt: new Date() });
      setSubmitted(true);
      setTimeout(() => setOpen(false), 1500);
    } catch (err) {
      console.error(err);
      setError("Ошибка отправки. Попробуйте снова.");
    }
  };

  if (!open) return null;

  return (
  <div
  className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] px-4"
  onClick={() => setOpen(false)}
>
  <div
    className="bg-white p-8 rounded-2xl w-full max-w-md text-center shadow-2xl transform transition-all duration-300 ease-out scale-100"
    onClick={(e) => e.stopPropagation()}
  >
    {!submitted ? (
      <>
        <div className="mb-6">
          <div className="w-16 h-16 bg-linear-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-sm text-gray-600">
            Get the latest news and updates delivered to your inbox
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <input
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-linear-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transform hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg hover:shadow-xl"
          >
            Subscribe
          </button>
          
          <p className="text-xs text-gray-500 text-left leading-relaxed">
            By subscribing, you agree to receive marketing emails from us. You can unsubscribe at any time. View our{' '}
            <a  className="text-blue-500 hover:text-blue-600 underline">
              Privacy Policy
            </a>
            .
          </p>
        </form>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm font-medium">{error}</p>
          </div>
        )}

        <button
          onClick={() => setOpen(false)}
          className="mt-4 text-sm text-gray-500 hover:text-gray-700 transition"
        >
          Maybe later
        </button>
      </>
    ) : (
      <div className="py-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Success!</h3>
        <p className="text-gray-600 mb-6">
          Thank you for subscribing! Check your inbox.
        </p>
        <button
          onClick={() => setOpen(false)}
          className="bg-gray-100 text-gray-700 font-medium px-6 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          Close
        </button>
      </div>
    )}
  </div>
</div>
  );
};

export default EmailPopup;
