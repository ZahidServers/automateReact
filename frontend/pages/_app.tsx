// pages/_app.tsx
import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { AuthProvider } from '../src/context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'aos/dist/aos.css';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import MouseParticles from '../src/components/MouseParticles';


function MyApp({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <MouseParticles count={500} />
      <Navbar />
      <Component {...pageProps} />
      <Footer />
    </AuthProvider>
  );
}

export default MyApp;
