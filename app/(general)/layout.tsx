import { Navbar } from "@/components";

export default function AboutLayout({
 children
}: {
 children: React.ReactNode;
}) {
  return (
    <>
    <Navbar/>
    <main className="flex flex-col items-center p-24">
      <span className="text-lg">Cience Bitch! </span>
      { children }
    </main >
    </>
  );
}