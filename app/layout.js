import './globals.css';
import './style.css';
import { BannerProvider } from './context/BannerContext';

export const metadata = {
  title: 'Dynamic Banners',
  description: 'A collection of dynamically generated banners.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <BannerProvider>{children}</BannerProvider>
      </body>
    </html>
  );
}