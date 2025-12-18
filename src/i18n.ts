import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n
    .use(initReactI18next)
    .init({
        resources: {
            az: {
                translation: {
                    welcome: "Xoş gəlmisiniz",
                    home: "Ana səhifə",
                    about: "Haqqımızda",
                },
            },
            en: {
                translation: {
                    welcome: "Welcome",
                    home: "Home",
                    about: "About",
                },
            },
            ru: {
                translation: {
                    welcome: "Добро пожаловать",
                    home: "Главная",
                    about: "О нас",
                },
            },
        },
        lng: localStorage.getItem("lang") || "az", // ✅ BURADA olmalıdır
        fallbackLng: "az",
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
