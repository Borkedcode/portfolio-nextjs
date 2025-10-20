import './styles/globals.css';     // ✅ path yang benar (1x naik)
import 'bootstrap/dist/css/bootstrap.min.css'; // kalau pakai bootstrap

export const metadata = {
  title: 'My Portfolio',
  description: 'Next.js portfolio website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
