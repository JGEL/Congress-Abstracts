import { AppLogo } from './app-logo';

export function Header() {
  return (
    <header className="bg-card border-b p-4 shadow-sm sticky top-0 z-40">
      <div className="container mx-auto flex items-center gap-4">
        <AppLogo className="h-8 w-8 text-primary" />
        <h1 className="text-xl md:text-2xl font-bold font-headline tracking-tight text-foreground">
          Comunicaciones Congreso SEDEM 2024, Bilbao
        </h1>
      </div>
    </header>
  );
}
