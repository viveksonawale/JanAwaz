// Layout.jsx
import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children, user }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="flex-1 flex flex-col">
        <Header user={user} onToggleSidebar={() => setIsSidebarOpen(true)} />
        <main className="p-4 flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
