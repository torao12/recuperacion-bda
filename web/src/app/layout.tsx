import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <nav className="navbar">
          <Link href="/" className="navbar-brand">
            Data<span>Corp</span>
          </Link>
        </nav>
        <main className="main-container">
          {children}
        </main>
      </body>
    </html>
  );
}