import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar";
import Header from "../Header/Header";

function DashboardLayout({ user }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      {/* Pass toggle function and state */}
      <Header user={user} onToggleSidebar={() => setIsSidebarOpen(true)} />

      <div className="flex">
        {/* Pass sidebar open state and setter */}
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

        {/* Page content */}
        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default DashboardLayout;