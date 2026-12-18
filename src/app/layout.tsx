import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/caveat/latin-400.css";
import "./style.css";
import "./refined.css";
export const metadata = {
  icons: { icon: "/icon.svg" },
  title: "A little something for you ✨",
  description: "Made with a lot of gratitude and a little bit of mischief.",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
