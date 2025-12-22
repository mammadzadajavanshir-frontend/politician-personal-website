import { useState } from "react"
import { Link } from "react-router"
import { NavbarItem } from "../../Constants/NavbarItem"
import type { NavbarItems } from "../../Types/Global"
import LanguageSwitcher from "../../Features/Components/LanguageSwitcher"
import { useTranslation } from "react-i18next" // 1. Import hook

const Header = () => {
    const { t } = useTranslation(); // 2. Initialize hook
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    // Helper to generate translation keys from your existing NavbarItem names
    // Example: "Home" -> "nav.home", "Contact Us" -> "nav.contact_us"
    const getNavLabel = (name: string) => {
        const key = `nav.${name.toLowerCase().replace(/\s+/g, '_')}`;
        return t(key, name); // Returns translation, falls back to original name if missing
    }

    return (
        <header className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 shadow-lg">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-26">
                    <div className="flex justify-between items-center space-x-4">
                        <Link to="/" className="flex items-center space-x-3 sm:space-x-4 group z-10">
                            {/* Translated Name */}
                            <h1 className="text-5xl sm:text-6xl text-white tracking-tight transition-opacity duration-300 group-hover:opacity-80" style={{ fontFamily: 'birthstone, serif' }}>
                                {t('header.title')}
                            </h1>

                            <div className="hidden sm:block h-8 w-px bg-white/20"></div>

                            <div className="bg-white/10 backdrop-blur-sm p-1.5 sm:p-2 rounded-lg transition-all duration-300 group-hover:bg-white/20" >
                                <img
                                    className="w-0 h-0 sm:w-12 sm:h-12 object-contain"
                                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Milli_C%C9%99bh%C9%99_Partiyas%C4%B1n%C4%B1n_loqosu.svg/1200px-Milli_C%C9%99bh%C9%99_Partiyas%C4%B1n%C4%B1n_loqosu.svg.png"
                                    alt={t('header.logo_alt')} // Translated Alt Text
                                />
                            </div>
                        </Link>

                        <LanguageSwitcher />
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:block">
                        <ul className="flex items-center space-x-2">
                            {NavbarItem.map((item: NavbarItems) => (
                                <li key={item.id}>
                                    <Link
                                        to={item.path}
                                        className="px-4 py-2 text-2xl font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
                                        style={{ fontFamily: 'livvic, serif' }}
                                    >
                                        {/* Dynamic Translation */}
                                        {getNavLabel(item.name)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Animated Hamburger Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors duration-300 z-10"
                        aria-label="Toggle menu"
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span
                                className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                    }`}
                            ></span>
                            <span
                                className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                                    }`}
                            ></span>
                            <span
                                className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                    }`}
                            ></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Navigation */}
                <div
                    className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                >
                    <nav className="py-4 border-t border-white/10">
                        <ul className="space-y-1">
                            {NavbarItem.map((item: NavbarItems, index: number) => (
                                <li
                                    key={item.id}
                                    className={`transform transition-all duration-300 ease-out ${mobileMenuOpen
                                        ? 'translate-x-0 opacity-100'
                                        : '-translate-x-4 opacity-0'
                                        }`}
                                    style={{
                                        transitionDelay: mobileMenuOpen ? `${index * 50}ms` : '0ms'
                                    }}
                                >
                                    <Link
                                        to={item.path}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block px-4 py-3 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    >
                                        {/* Dynamic Translation */}
                                        {getNavLabel(item.name)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default Header