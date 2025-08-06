import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { InfoIcon, CheckCircle, ChevronRight } from "lucide-react";

interface FrameworkPhase {
  name: string;
  description: string;
  completed: boolean;
}

interface Framework {
  id: string;
  name: string;
  description: string;
  image: string;
  phases: FrameworkPhase[];
  isRecommended?: boolean;
}

const FrameworkSelector = () => {
  const [selectedFramework, setSelectedFramework] = useState<string>("idea");

  const frameworks: Framework[] = [
    {
      id: "idea",
      name: "idEA Framework",
      description:
        "Comprehensive enterprise architecture framework optimized for Indonesian organizations.",
      image:
        "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=400&q=80",
      isRecommended: true,
      phases: [
        {
          name: "Project Planning",
          description: "Define scope, objectives, and stakeholders",
          completed: true,
        },
        {
          name: "Business Architecture",
          description: "Map business processes and capabilities",
          completed: false,
        },
        {
          name: "Data Architecture",
          description: "Design data models and information flows",
          completed: false,
        },
        {
          name: "Application Architecture",
          description: "Define application portfolio and integrations",
          completed: false,
        },
        {
          name: "Technology Architecture",
          description: "Plan infrastructure and technology stack",
          completed: false,
        },
        {
          name: "Architecture Implementation",
          description: "Execute and monitor implementation",
          completed: false,
        },
      ],
    },
    {
      id: "togaf",
      name: "TOGAF",
      description:
        "The Open Group Architecture Framework - industry standard for enterprise architecture.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
      phases: [
        {
          name: "Preliminary",
          description: "Prepare the organization for architecture projects",
          completed: false,
        },
        {
          name: "Architecture Vision",
          description: "Define scope and create vision",
          completed: false,
        },
        {
          name: "Business Architecture",
          description: "Develop business architecture",
          completed: false,
        },
        {
          name: "Information Systems Architecture",
          description: "Develop data and application architectures",
          completed: false,
        },
        {
          name: "Technology Architecture",
          description: "Develop technology architecture",
          completed: false,
        },
        {
          name: "Opportunities & Solutions",
          description: "Identify implementation opportunities",
          completed: false,
        },
      ],
    },
    {
      id: "zachman",
      name: "Zachman Framework",
      description:
        "Logical structure for classifying and organizing enterprise architecture artifacts.",
      image:
        "https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?w=400&q=80",
      phases: [
        {
          name: "Scope Context",
          description: "Define enterprise scope and business model",
          completed: false,
        },
        {
          name: "Business Model",
          description: "Define business entities and processes",
          completed: false,
        },
        {
          name: "System Model",
          description: "Design system architecture",
          completed: false,
        },
        {
          name: "Technology Model",
          description: "Consider technology constraints",
          completed: false,
        },
        {
          name: "Components",
          description: "Detailed specifications",
          completed: false,
        },
        {
          name: "Working System",
          description: "Operational enterprise",
          completed: false,
        },
      ],
    },
  ];

  const currentFramework =
    frameworks.find((f) => f.id === selectedFramework) || frameworks[0];

  return (
    <Card className="w-full h-full bg-white shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>EA Framework Selection</span>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <InfoIcon className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p className="w-80">
                  Select an Enterprise Architecture framework to guide your EA
                  development process. AI assistance is available for all
                  frameworks.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>
        <CardDescription>
          Choose a framework to structure your enterprise architecture
          development
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs
          defaultValue={selectedFramework}
          onValueChange={setSelectedFramework}
          className="w-full"
        >
          <TabsList className="grid grid-cols-3 mb-4">
            {frameworks.map((framework) => (
              <TabsTrigger
                key={framework.id}
                value={framework.id}
                className="relative"
              >
                {framework.name}
                {framework.isRecommended && (
                  <Badge
                    variant="secondary"
                    className="absolute -top-2 -right-2 text-xs"
                  >
                    Recommended
                  </Badge>
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          {frameworks.map((framework) => (
            <TabsContent
              key={framework.id}
              value={framework.id}
              className="space-y-4"
            >
              <div className="flex flex-col space-y-4">
                <div className="relative h-40 rounded-md overflow-hidden">
                  <img
                    src={framework.image}
                    alt={`${framework.name} illustration`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                    <h3 className="text-white font-semibold text-lg">
                      {framework.name}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{framework.description}</p>

                <div className="space-y-2">
                  <h4 className="font-medium">Framework Phases</h4>
                  <div className="space-y-2">
                    {framework.phases.map((phase, index) => (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-2 rounded-md ${phase.completed ? "bg-green-50" : "bg-gray-50"}`}
                      >
                        <div className="flex items-center space-x-2">
                          {phase.completed ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <div className="h-4 w-4 rounded-full border border-gray-300 flex items-center justify-center">
                              <span className="text-xs">{index + 1}</span>
                            </div>
                          )}
                          <span
                            className={`text-sm ${phase.completed ? "text-green-700" : "text-gray-700"}`}
                          >
                            {phase.name}
                          </span>
                        </div>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                              >
                                <InfoIcon className="h-3 w-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{phase.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Learn More</Button>
        <Button className="flex items-center">
          Start with {currentFramework.name}
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default FrameworkSelector;
