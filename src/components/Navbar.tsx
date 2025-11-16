import { Shield } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-card/50 backdrop-blur-xl border-b border-border z-10">
      <div className="h-full px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-lg font-bold text-foreground">Explainable Intrusion Detection System</h1>
            <p className="text-xs text-muted-foreground">Dataset & Model Reports Dashboard</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            <span className="text-xs font-medium text-primary">v1.0.0</span>
          </div>
        </div>
      </div>
    </header>
  );
}
