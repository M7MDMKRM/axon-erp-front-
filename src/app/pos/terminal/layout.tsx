// POS has its own full-screen layout with no sidebar/padding
export default function PosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f5f5f5] dark:bg-[#0d0d0d]">
      {children}
    </div>
  );
}
