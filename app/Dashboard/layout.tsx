import Sidebar from "@/components/Sidebar";


export default function DashboardLayout({ children }: any) {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 p-6 overflow-auto">
        {children}
      </div>
    </div>
  );
}
