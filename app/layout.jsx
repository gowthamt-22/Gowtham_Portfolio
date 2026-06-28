import '../globals.css';

export const metadata = {
  title: 'Gowtham Portfolio',
  description: 'Data Analyst Portfolio - Gowtham Thyagarajan',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
