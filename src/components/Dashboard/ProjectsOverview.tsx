import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, BarChart2, Clock, Users } from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  status: "in-progress" | "completed" | "planning";
  progress: number;
  lastModified: string;
  thumbnail?: string;
  team: TeamMember[];
}

interface ProjectsOverviewProps {
  projects?: Project[];
  onCreateProject?: () => void;
  onViewProject?: (projectId: string) => void;
}

const ProjectsOverview: React.FC<ProjectsOverviewProps> = ({
  projects = [
    {
      id: "1",
      name: "Retail Banking EA",
      description: "Enterprise Architecture for retail banking division",
      status: "in-progress",
      progress: 65,
      lastModified: "2 days ago",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      team: [
        {
          id: "1",
          name: "Alex Johnson",
          initials: "AJ",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
        },
        {
          id: "2",
          name: "Maria Garcia",
          initials: "MG",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
        },
        {
          id: "3",
          name: "David Kim",
          initials: "DK",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
        },
      ],
    },
    {
      id: "2",
      name: "IT Infrastructure Modernization",
      description: "Technology architecture for cloud migration",
      status: "planning",
      progress: 25,
      lastModified: "5 days ago",
      thumbnail:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
      team: [
        {
          id: "4",
          name: "Sarah Lee",
          initials: "SL",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        },
        {
          id: "5",
          name: "James Wilson",
          initials: "JW",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
        },
      ],
    },
    {
      id: "3",
      name: "Data Governance Framework",
      description: "Data architecture and governance model",
      status: "completed",
      progress: 100,
      lastModified: "2 weeks ago",
      thumbnail:
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
      team: [
        {
          id: "6",
          name: "Emily Chen",
          initials: "EC",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
        },
        {
          id: "7",
          name: "Robert Taylor",
          initials: "RT",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
        },
        {
          id: "8",
          name: "Lisa Wong",
          initials: "LW",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
        },
      ],
    },
  ],
  onCreateProject = () => console.log("Create project clicked"),
  onViewProject = (id) => console.log(`View project ${id} clicked`),
}) => {
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "in-progress":
        return "secondary";
      case "completed":
        return "default";
      case "planning":
        return "outline";
      default:
        return "secondary";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "in-progress":
        return "In Progress";
      case "completed":
        return "Completed";
      case "planning":
        return "Planning";
      default:
        return status;
    }
  };

  return (
    <div className="w-full bg-background">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">EA Projects</h2>
          <p className="text-muted-foreground">
            Manage your enterprise architecture projects
          </p>
        </div>
        <Button onClick={onCreateProject}>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="overflow-hidden">
            {project.thumbnail && (
              <div className="relative h-40 w-full overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={`${project.name} thumbnail`}
                  className="w-full h-full object-cover"
                />
                <Badge
                  variant={getStatusBadgeVariant(project.status)}
                  className="absolute top-3 right-3"
                >
                  {getStatusLabel(project.status)}
                </Badge>
              </div>
            )}
            <CardHeader>
              <CardTitle>{project.name}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center">
                  <Clock className="mr-1 h-4 w-4" />
                  <span>{project.lastModified}</span>
                </div>
                <div className="flex items-center">
                  <BarChart2 className="mr-1 h-4 w-4" />
                  <span>{project.progress}% complete</span>
                </div>
              </div>

              <div className="flex items-center">
                <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                <div className="flex -space-x-2">
                  {project.team.slice(0, 3).map((member) => (
                    <Avatar
                      key={member.id}
                      className="border-2 border-background h-8 w-8"
                    >
                      {member.avatar ? (
                        <AvatarImage src={member.avatar} alt={member.name} />
                      ) : (
                        <AvatarFallback>{member.initials}</AvatarFallback>
                      )}
                    </Avatar>
                  ))}
                  {project.team.length > 3 && (
                    <Avatar className="border-2 border-background h-8 w-8">
                      <AvatarFallback>
                        +{project.team.length - 3}
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => onViewProject(project.id)}
              >
                View Project
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProjectsOverview;
