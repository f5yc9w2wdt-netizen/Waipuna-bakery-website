import { RouterProvider, useRouter } from "./components/Router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Reviews from "./pages/Reviews";
import Visit from "./pages/Visit";
import { motion, AnimatePresence } from "motion/react";

function AppContent() {
  const { currentRoute } = useRouter();

  const renderPage = () => {
    switch (currentRoute) {
      case "/":
        return <Home />;
      case "/menu":
        return <Menu />;
      case "/about":
        return <About />;
      case "/reviews":
        return <Reviews />;
      case "/visit":
        return <Visit />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream-light text-espresso-brown font-sans selection:bg-caramel/25 selection:text-espresso-brown flour-dusted">
      {/* Editorial Header bar */}
      <Navbar />

      {/* Main Content Area with elegant page transition motion */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
