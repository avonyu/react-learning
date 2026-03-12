import { NavLink } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { Home, Database, HardDrive, Layers, ListTodo } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "首页", icon: Home },
  { to: "/localStorage", label: "localStorage 示例", icon: Database },
  { to: "/indexedDB", label: "IndexedDB 示例", icon: HardDrive },
  { to: "/context", label: "Context 示例", icon: Layers },
  { to: "/todo", label: "Zustand Todo", icon: ListTodo },
];

export default function Layout() {
  return (
    <div className="min-h-screen flex">
      {/* 左侧导航栏 - 固定不滚动 */}
      <aside className="w-64 bg-card border-r border-border flex flex-col sticky top-0 h-screen">
        <div className="p-4 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">React Learning from AI</h2>
        </div>
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2 rounded-md transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* 右侧内容区域 - 独立滚动 */}
      <main className="flex-1 bg-background overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}
