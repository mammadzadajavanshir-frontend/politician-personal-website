import { useTranslation } from "react-i18next";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();
    const [isHovered, setIsHovered] = useState(false);

    const changeLang = (lang: string) => {
        i18n.changeLanguage(lang);
        localStorage.setItem("lang", lang);
    };

    const languages = [
        { code: "az", label: "AZ" },
        { code: "en", label: "EN" },
        { code: "ru", label: "RU" }
    ];

    const currentLang = languages.find(lang => lang.code === i18n.language) || languages[0];

    return (
        <div
            className="relative z-300"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Main Button */}
            <motion.div
                className="w-9 h-9 rounded-full  shadow-lg border-3 border-gray-100 flex items-center justify-center cursor-pointer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <span className="font-bold text-sm text-white">{currentLang.label}</span>
            </motion.div>

            {/* Hover Menu */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                    >
                        {languages.map((lang, index) => {
                            const isActive = i18n.language === lang.code;

                            return (
                                <motion.button
                                    key={lang.code}
                                    onClick={() => changeLang(lang.code)}
                                    className={`
                                        w-full px-5 py-2.5 text-sm font-medium text-left
                                        transition-all duration-200
                                        ${isActive
                                            ? 'bg-blue-900 text-white'
                                            : 'text-gray-700 hover:bg-gray-50'
                                        }
                                    `}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ x: 4 }}
                                >
                                    {lang.label}
                                </motion.button>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LanguageSwitcher;