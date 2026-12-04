import Sidebar from "@/components/Sidebar";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-screen w-full grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)]">
      <Sidebar />
      <main className="min-w-0 bg-white">
        {children}
      </main>
    </div>
  );
}