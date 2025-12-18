import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import your translation files directly
import enJSON from "./locales/en.json";
import ruJSON from "./locales/ru.json";
import azJSON from "./locales/az.json";

i18n
    .use(initReactI18next) // passes i18n down to react-i18next
    .init({
        resources: {
            en: {
                translation: enJSON
            },
            ru: {
                translation: ruJSON
            },
            az: {
                translation: azJSON
            },
        },
        lng: "az", // default language to use on startup
        fallbackLng: "az", // fallback language if a translation is missing
        interpolation: {
            escapeValue: false, // react already safes from xss
        },
    });

export default i18n;