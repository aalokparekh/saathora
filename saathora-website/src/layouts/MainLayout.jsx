import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";
import ScrollToTop from "../components/ScrollToTop";
import BusinessSchema from "../components/BusinessSchema";

export default function MainLayout() {
    return (
        <>
            <BusinessSchema />
            <ScrollProgress />
            <ScrollToTop />

            <Navbar />

            <main>
                <Outlet />
            </main>

            <Footer />
        </>
    );
}