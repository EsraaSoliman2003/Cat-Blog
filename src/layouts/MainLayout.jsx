// use Navbar
import Footer from "./Footer/Footer";
import Navbar from "./Navbar/Navbar";

export default function MainLayout({ children }) {
  return (
    <div
      className={`min-h-screen flex flex-col overflow-x-hidden transition-colors duration-navbar`}
    >
      <Navbar />
      <main className="flex-1 min-h-[calc(100vh-72px)] flex flex-col items-center justify-center">
        {children}
      </main>
      <Footer />
    </div>
  );
}