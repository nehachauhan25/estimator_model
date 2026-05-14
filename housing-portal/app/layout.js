import "./globals.css";
import Link from "next/link";
import { Home, LayoutDashboard, Activity } from "lucide-react";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex bg-gray-50 min-h-screen">
        {/* Shared Sidebar */}
        <aside className="w-64 bg-white border-r shadow-sm flex flex-col">
          <div className="p-6 border-b font-bold text-xl text-blue-600 flex items-center gap-2">
            <Home size={24} /> PropPortal
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <Link href="/estimator" className="flex items-center gap-3 p-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
              <Activity size={20} /> Value Estimator
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 text-gray-400 cursor-not-allowed">
              <LayoutDashboard size={20} /> Analytics (Locked)
            </Link>
          </nav>
        </aside>
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </body>
    </html>
  );
}