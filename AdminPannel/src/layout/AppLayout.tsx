import { Outlet } from "react-router-dom";
import { SidebarProvider } from "../context/SidebarContext";
import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";
import Backdrop from "./Backdrop";

export default function AppLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex bg-slate-50">
        <AppSidebar />
        <Backdrop />

        <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
          <AppHeader />
          <main className="flex-1 p-4 sm:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
