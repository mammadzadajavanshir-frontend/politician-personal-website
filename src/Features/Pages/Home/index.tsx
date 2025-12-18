import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import LoadingIntro from "../../../Components/LoadingIntro";
import EmailPopup from "../../../Components/EmailPopup";

const HomePage = () => {
    const { t } = useTranslation();
    const [showLoading, setShowLoading] = useState(false);
    const [showEmailPopup, setShowEmailPopup] = useState(false);

    useEffect(() => {

        const hasSeenLoading = sessionStorage.getItem('hasSeenLoading');
        
        if (!hasSeenLoading) {
            setShowLoading(true);
        }
    }, []);

    const handleLoadingComplete = () => {
        setShowLoading(false);
        
        sessionStorage.setItem('hasSeenLoading', 'true');
        
     
        setTimeout(() => {
            setShowEmailPopup(true);
        }, 500);
    };

    return (
        <>
            {showLoading && <LoadingIntro onComplete={handleLoadingComplete} />}
            {showEmailPopup && <EmailPopup />}
            
            <div className="p-4 flex flex-col justify-center items-center gap-4">
                <h1 className="text-2xl font-bold">{t("home")}</h1>
                <img
                    className="w-[300px] h-auto rounded-lg shadow-lg"
                    src="https://cdn.yenisabah.az/resize.php?w=0&h=0&file=image_750x422_67a20578d36db.jpg"
                    alt="Home"
                />
            </div>
        </>
    );
};

export default HomePage;