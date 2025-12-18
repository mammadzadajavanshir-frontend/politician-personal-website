import { useTranslation } from "react-i18next";

const HomePage = () => {
    const { t } = useTranslation(); // ✅ BURADA

    return (
        <div className="p-4 flex justify-center items-center">
            <h1 className="text-2xl font-bold">{t("home")}</h1>
            <img
                className="w-[300px] h-auto"
                src="https://cdn.yenisabah.az/resize.php?w=0&h=0&file=image_750x422_67a20578d36db.jpg"
                alt=""
            />
        </div>
    );
};

export default HomePage;
