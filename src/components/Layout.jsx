import Header from "./Header";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white font-sans">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-10">{children}</main>
    </div>
  );
}
