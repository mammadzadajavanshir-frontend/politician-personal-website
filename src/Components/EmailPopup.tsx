import { useState, useEffect } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";


const EmailPopup = () => {
  const [open, setOpen] = useState(false); // изначально закрыт
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 50000); // 50000ms = 50 секунд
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
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-white p-6 rounded-xl w-80 text-center shadow-lg animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {!submitted ? (
          <>
            <h2 className="text-lg font-semibold mb-2">Подпишись</h2>
            <p className="text-sm text-gray-500 mb-4">Введите свой email</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="submit"
                className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
              >
                Отправить
              </button>
            </form>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </>
        ) : (
          <p className="text-green-600 font-medium">Спасибо! Email отправлен.</p>
        )}
      </div>
    </div>
  );
};

export default EmailPopup;
