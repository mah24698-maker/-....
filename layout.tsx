export const metadata = {
  title: 'Anime Site',
  description: 'Starter anime site using Consumet API',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        <header className="p-4 border-b">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-2xl font-bold">Anime Site</h1>
          </div>
        </header>
        <main className="container mx-auto max-w-4xl p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
