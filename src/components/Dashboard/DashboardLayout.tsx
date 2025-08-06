import React from "react";
import { Outlet } from "react-router-dom";
import {
  Home,
  BarChart2,
  FileText,
  Settings,
  Users,
  LogOut,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-16 md:w-64 border-r bg-card flex flex-col">
        <div className="p-4 flex items-center justify-center md:justify-start gap-2">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
            <BarChart2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold hidden md:block">EA Architect AI</h1>
        </div>

        <Separator />

        <nav className="flex-1 p-2 space-y-1">
          <NavItem icon={<Home />} label="Dashboard" active />
          <NavItem icon={<FileText />} label="Projects" />
          <NavItem icon={<BarChart2 />} label="Diagrams" />
          <NavItem icon={<Users />} label="Team" />
          <NavItem icon={<Settings />} label="Settings" />
        </nav>

        <div className="p-4 mt-auto">
          <Separator className="mb-4" />
          <NavItem icon={<HelpCircle />} label="Help & Support" />
          <NavItem icon={<LogOut />} label="Logout" />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b bg-card flex items-center justify-between px-4">
          <div>
            <h2 className="text-lg font-medium">
              Enterprise Architecture Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <HelpCircle className="h-4 w-4 mr-2" />
              <span className="hidden md:inline">Help</span>
            </Button>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2 cursor-pointer">
                    <Avatar>
                      <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=enterprise" />
                      <AvatarFallback>EA</AvatarFallback>
                    </Avatar>
                    <span className="hidden md:inline font-medium">
                      John Doe
                    </span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Your Account</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const NavItem = ({ icon, label, active = false }: NavItemProps) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${active ? "bg-primary/10 text-primary" : "hover:bg-muted"}`}
          >
            <span className="flex-shrink-0">{icon}</span>
            <span className="hidden md:inline">{label}</span>
          </button>
        </TooltipTrigger>
        <TooltipContent side="right" className="md:hidden">
          <p>{label}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default DashboardLayout;
