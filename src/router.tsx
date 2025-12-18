import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import ContactPage from "./Features/Pages/Contact";
import BiographyPage from "./Features/Pages/Biography";
import NewsPage from "./Features/Pages/News";
import CareerPage from "./Features/Pages/Career";
import MediaPage from "./Features/Pages/Media";
import HomePage from "./Features/Pages/Home";
import NewsDetail from "./Features/Pages/News/NewsDetail";
import PrivacyPolicy from "./Features/Pages/PrivacyPolicy";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <HomePage />,
            },
            {
                path: "/media",
                element: <MediaPage />,
            },
            {
                path: "/contact",
                element: <ContactPage />,
            },
            {
                path: "/biography",
                element: <BiographyPage />,
            },
            {
                path: "/news",
                element: <NewsPage />,
            },
            {
                path: "/career",
                element: <CareerPage />,
            },

            {
                path: '/news/:slug',
                element: <NewsDetail />,
            },
            {
                path: 'privacy-policy',
                element: <PrivacyPolicy />,
            }

        ]
    }
])