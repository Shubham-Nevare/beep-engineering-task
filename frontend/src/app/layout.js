
import "./globals.css";

export const metadata = {
  title: "Beep Jobs | Find Your First Job",
  description:
    "Discover fresher-friendly job opportunities across India. Search jobs and filter by location.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
