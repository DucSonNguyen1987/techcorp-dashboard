import Header from "./Header";

// Layout global : inclut le Header et définit la zone centrale pour les pages
export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-6">
        {children}
      </main>
    </div>
  );
}
