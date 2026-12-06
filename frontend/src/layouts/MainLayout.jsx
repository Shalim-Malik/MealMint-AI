
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function MainLayout({ children, showFooter = false }) {
    return (
        <div className="app-shell">
            <Navbar />
            <main>{children}</main>
            {showFooter && <Footer />}
        </div>
    );
}

export default MainLayout;
