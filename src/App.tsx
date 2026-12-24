import Background from "@/components/Background";
import WIP from "@/components/WIP";

export default function App() {
  return (
    <div className="relative min-h-dvh">
      <Background />
      <main className="relative z-10 flex min-h-dvh w-full items-center justify-center">
        <WIP />
      </main>
    </div>
  );
}
