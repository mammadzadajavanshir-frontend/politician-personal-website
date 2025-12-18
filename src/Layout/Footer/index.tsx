import { Link } from "react-router"
import { useTranslation } from "react-i18next"

const Footer = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear()

    const socialLinks = [
        {
            name: "LinkedIn",
            url: "https://az.linkedin.com/in/razinurullayev",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            )
        },
        {
            name: "Facebook",
            url: "https://www.facebook.com/razi.nurullayev/?locale=az_AZ",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.675 0h-21.35C.597 0 0 .593 0 1.326v21.348C0 23.407.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.466.099 2.797.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.31h3.587
                    l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.407 24 22.674V1.326C24 .593 23.403 0 22.675 0z" />
                </svg>
            )
        },
        {
            name: "YouTube",
            url: "https://www.youtube.com/@RaziNurullayev/videos",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
            )
        },
        {
            name: "X",
            url: "https://x.com/RaziNurullayev",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
            )
        },
        {
            name: "Instagram",
            url: "https://www.instagram.com/razinurullayev/",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
            )
        }
    ]

    // Defined inside component so it re-renders on language change
    const footerLinks = [
        { name: t('nav.media'), path: "/media" },
        { name: t('nav.contact'), path: "/contact" },
        { name: t('nav.news'), path: "/news" },
        { name: t('nav.career'), path: "/career" },
        { name: t('nav.biography'), path: "/biography" },
        { name: t('nav.blog'), path: "https://blog.razinurullayev.com/?_gl=1*150i9lf*_ga*ODc5NDA4NDMyLjE3NjUzMDYwMjI.*_ga_MN069E5CMN*czE3NjU3MTY4NjQkbzIkZzAkdDE3NjU3MTY4NjQkajYwJGwwJGgw" }
    ]

    return (
        <footer className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <img
                                className="w-16 h-16 object-contain bg-white/10 backdrop-blur-sm p-2 rounded-lg"
                                src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Emblem_of_Azerbaijan.svg"
                                alt={t('header.logo_alt')}
                            />
                            {/* Uses the same title key as header for consistency */}
                            <h2 className="text-4xl" style={{ fontFamily: 'birthstone, serif' }}>{t('header.title')}</h2>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed">
                            {t('footer.slogan_line_1')}
                            <br />
                            {t('footer.slogan_line_2')}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="md:mx-auto">
                        <h3 className="text-lg font-semibold mb-4">{t('footer.headers.quick_links')}</h3>
                        <ul className="space-y-2">
                            {footerLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-white/70 hover:text-white text-sm inline-block transform transition-all duration-300 ease-out hover:translate-x-1"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div className="md:ml-auto">
                        <h3 className="text-lg font-semibold mb-4">{t('footer.headers.social')}</h3>
                        <div className="flex flex-wrap gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative"
                                    aria-label={social.name}
                                >
                                    <div className="w-11 h-11 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110 group-hover:-translate-y-1">
                                        {social.icon}
                                    </div>
                                    <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                                        {social.name}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 my-8"></div>

                {/* Bottom Bar */}
                <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                    <p className="text-white/60 text-sm">
                        © {currentYear} {t('header.title')}. {t('footer.copyright')}
                    </p>
                    <p className="text-white/60 text-sm">
                        {t('footer.tagline')}
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer