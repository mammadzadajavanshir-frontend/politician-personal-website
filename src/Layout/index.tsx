import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router'
import ScrollToTop from '../Components/ScrollToTop'

const Layout = () => {
    return (
        <>
            <ScrollToTop /> {/* 👇 Starts working here */}
            <Header />
            <Outlet />
            <Footer />
        </>
    )
}

export default Layout