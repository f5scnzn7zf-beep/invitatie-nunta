
export const metadata = {
  title: 'Larisa & Alex',
  description: 'Wedding Invitation',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
