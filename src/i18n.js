import i18n from "i18next"; 
import { initReactI18next } from "react-i18next"; 

i18n.use(initReactI18next).init({
    resources: {
        uz: {
            translation: {
                greeting: "salom dunyo",
                button: "bosish",
                sarlavha: "Junior IT Academyasi",
                mant: "men juniorda oqiyabman "
            }
        },
        en: {
            translation: {
                greeting: "Hello world",
                button: "Click",
                sarlavha: "Junior IT Academy",
                mant: "I am a junior in high school."
            }
        },
        ru: {
            translation: { 
                greeting: "Привет, мир!",
                button: "Кнопка",
                sarlavha: "Младшая ИТ Академия",
                mant: "Я учусь в предпоследнем классе средней школы."
            }
        },
    },
    lng: "uz",
    fallbackLng: "uz",
});

export default i18n;
