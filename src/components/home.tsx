import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ChevronRight,
  BarChart3,
  FileText,
  Settings,
  Users,
  PlusCircle,
  Layers,
  Activity,
  Database,
} from "lucide-react";

import ProjectsOverview from "./Dashboard/ProjectsOverview";
import DiagramGenerator from "./Dashboard/DiagramGenerator";
import FrameworkSelector from "./Dashboard/FrameworkSelector";

export default function Home() {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="hidden md:flex w-64 flex-col border-r bg-card">
        <div className="flex h-16 items-center border-b px-6">
          <h2 className="text-lg font-semibold">EA Architect AI</h2>
        </div>
        <div className="flex flex-col space-y-1 p-2">
          <Button variant="ghost" className="justify-start">
            <BarChart3 className="mr-2 h-4 w-4" />
            Dashboard
          </Button>
          <Button variant="ghost" className="justify-start">
            <FileText className="mr-2 h-4 w-4" />
            Projects
          </Button>
          <Button variant="ghost" className="justify-start">
            <Layers className="mr-2 h-4 w-4" />
            Frameworks
          </Button>
          <Button variant="ghost" className="justify-start">
            <Database className="mr-2 h-4 w-4" />
            Repository
          </Button>
          <Button variant="ghost" className="justify-start">
            <Activity className="mr-2 h-4 w-4" />
            Analysis
          </Button>
          <Button variant="ghost" className="justify-start">
            <Users className="mr-2 h-4 w-4" />
            Team
          </Button>
          <Button variant="ghost" className="justify-start">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b px-6">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold">Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Project
            </Button>
            <Avatar>
              <AvatarImage
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=enterprise"
                alt="User"
              />
              <AvatarFallback>EA</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="grid gap-6">
            {/* Welcome Card */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Welcome to EA Architect AI</CardTitle>
                <CardDescription>
                  Simplify EA, accelerate transformation. Your intelligent
                  Enterprise Architecture assistant.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <Badge variant="outline">idEA Framework</Badge>
                  <Badge variant="outline">AI-Powered</Badge>
                  <Badge variant="outline">Enterprise Architecture</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Main Dashboard Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Column - Framework Selector */}
              <Card className="md:col-span-1">
                <CardHeader>
                  <CardTitle>EA Frameworks</CardTitle>
                  <CardDescription>
                    Select a framework to guide your EA project
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px]">
                    <FrameworkSelector />
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Right Column - Projects and Diagram Generator */}
              <div className="md:col-span-2 space-y-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Your EA Projects</CardTitle>
                      <CardDescription>
                        Recent and ongoing Enterprise Architecture projects
                      </CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      View All
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <ProjectsOverview />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Diagram Generator</CardTitle>
                    <CardDescription>
                      Create EA diagrams with AI assistance
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="business">
                      <TabsList className="mb-4">
                        <TabsTrigger value="business">Business</TabsTrigger>
                        <TabsTrigger value="data">Data</TabsTrigger>
                        <TabsTrigger value="application">
                          Application
                        </TabsTrigger>
                        <TabsTrigger value="technology">Technology</TabsTrigger>
                      </TabsList>
                      <TabsContent value="business">
                        <DiagramGenerator diagramType="business" />
                      </TabsContent>
                      <TabsContent value="data">
                        <DiagramGenerator diagramType="data" />
                      </TabsContent>
                      <TabsContent value="application">
                        <DiagramGenerator diagramType="application" />
                      </TabsContent>
                      <TabsContent value="technology">
                        <DiagramGenerator diagramType="technology" />
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
