import "./globals.css";


export const metadata = {
  title: 'AI Book Summary App',
  description: 'Summarize books quickly using AI',
  openGraph: {
    title: 'AI Book Summary App',
    description: 'Generate clear book summaries in seconds',
    url: 'https://yourdomain.com',
    siteName: 'AI Book Summary',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Book Summary App',
    description: 'Summarize books with one click',
    images: ['/og-image.png'],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
   <body>
        {children}
      </body>
    </html>
  );
}
