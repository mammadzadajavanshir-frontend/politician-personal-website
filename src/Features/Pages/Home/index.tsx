import { useState } from 'react';
import LoadingIntro from "../../../Components/LoadingIntro";
import EmailPopup from '../../../Components/EmailPopup';


const HomePage = () => {
    const [showLoading, setShowLoading] = useState(true);

    return (
        <>
            {showLoading && (
                <LoadingIntro onComplete={() => setShowLoading(false)} />
            )}

            
            
            <div className="p-4 flex flex-col justify-center items-center min-h-screen">
                <EmailPopup />
                <h1 className="text-2xl font-bold mb-4">Razi Nurullayev Ana Sehife</h1>
                <img 
                    className="w-full max-w-3xl h-auto" 
                    src="https://cdn.yenisabah.az/resize.php?w=0&h=0&file=image_750x422_67a20578d36db.jpg" 
                    alt="Razi Nurullayev" 
                />
            </div>
        </>
    );
}

export default HomePage;