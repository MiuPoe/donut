import { Logo } from "@/components/molecules/Logo";
import { RoleSelector } from "@/components/organisms/RoleSelector";

export function LoginTemplate() {
  return (
    <main
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#1A1625" }}
    >
      <header className="p-6 md:p-8">
        <Logo />
      </header>

      <section className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
          Bienvenido a{" "}
          <span style={{ color: "#C4B5FD" }}>The Donut Factory</span>
        </h1>
        <p className="text-white/60 text-lg mb-12">¿Cómo vas a entrar hoy?</p>
        <RoleSelector />
      </section>

      <footer className="p-6 text-center text-xs text-white/30">
        Versión académica · The Donut Factory © 2026
      </footer>
    </main>
  );
}