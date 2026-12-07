import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteEffects from '@/components/SiteEffects';
import './globals.css';

export const metadata = {
  title: 'Aashiyana Lights — Luxury Lighting & Accessories',
  description:
    'Aashiyana Lights — luxury chandeliers, designer pendants, wall sconces, LED solutions, and bespoke interior lighting since 1995.',
  icons: { icon: '/assets/images/logo.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Outfit:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>
        <div id="preloader">
          <div className="loader-wrap">
            <div className="loader-ring" />
            <img src="/assets/images/logo.png" alt="Aashiyana" className="loader-logo" />
          </div>
        </div>
        <Header />
        {children}
        <Footer />
        <button id="backToTop" className="back-to-top" aria-label="Back to top">
          <i className="fa-solid fa-chevron-up" />
        </button>
        <SiteEffects />
      </body>
    </html>
  );
}
