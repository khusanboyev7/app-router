import "./globals.css";

export const metadata = {
  title: "Users • App Router",
  description: "App Router users list + details",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <div className="container topbar__inner">
            <div className="brand">NEXT • USERS</div>
            <div className="badge">App Router</div>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="footer">
          <div className="container footer__inner">
            <span>Demo API: jsonplaceholder</span>
            <span className="muted">•</span>
            <span>TypeScript + Fetch</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
