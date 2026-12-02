import { BottomNav } from "@/components/app/BottomNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-bg min-h-screen">
      <div className="mx-auto w-full max-w-[520px] px-4 pb-32 pt-5">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
