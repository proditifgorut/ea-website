import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Download, Save, Eye, RefreshCw } from "lucide-react";

interface DiagramGeneratorProps {
  onSave?: (diagram: {
    type: string;
    subType: string;
    title: string;
    data: string;
    preview: string;
  }) => void;
}

const DiagramGenerator = ({ onSave = () => {} }: DiagramGeneratorProps) => {
  const [activeTab, setActiveTab] = useState("business");
  const [diagramSubType, setDiagramSubType] = useState("");
  const [diagramTitle, setDiagramTitle] = useState("");
  const [diagramData, setDiagramData] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");

  const diagramTypes = {
    business: [
      { value: "value-chain", label: "Value Chain Diagram" },
      { value: "business-model-canvas", label: "Business Model Canvas" },
      { value: "process-flow", label: "Process Flow Diagram" },
    ],
    data: [
      { value: "entity-relationship", label: "Entity Relationship Diagram" },
      { value: "data-flow", label: "Data Flow Diagram" },
      { value: "data-model", label: "Data Model" },
    ],
    application: [
      { value: "class-diagram", label: "UML Class Diagram" },
      { value: "sequence-diagram", label: "UML Sequence Diagram" },
      { value: "component-diagram", label: "UML Component Diagram" },
    ],
    technology: [
      { value: "infrastructure", label: "Infrastructure Diagram" },
      { value: "network", label: "Network Diagram" },
      { value: "deployment", label: "Deployment Diagram" },
    ],
  };

  const handleGenerate = () => {
    if (!diagramSubType || !diagramData) return;

    setIsGenerating(true);

    // Simulate AI diagram generation with a timeout
    setTimeout(() => {
      // In a real implementation, this would call an API to generate the diagram
      // For now, we'll just use a placeholder image
      const placeholderUrl = `https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80`;
      setPreviewUrl(placeholderUrl);
      setIsGenerating(false);
    }, 1500);
  };

  const handleSave = () => {
    if (!diagramSubType || !diagramTitle || !previewUrl) return;

    onSave({
      type: activeTab,
      subType: diagramSubType,
      title: diagramTitle,
      data: diagramData,
      preview: previewUrl,
    });
  };

  const handleExport = () => {
    // In a real implementation, this would download the diagram
    console.log("Exporting diagram...");
  };

  return (
    <Card className="w-full bg-white">
      <CardHeader>
        <CardTitle>EA Diagram Generator</CardTitle>
        <CardDescription>
          Generate enterprise architecture diagrams using AI. Select a diagram
          type, provide a description, and let AI create your diagram.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="business">Business</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
            <TabsTrigger value="application">Application</TabsTrigger>
            <TabsTrigger value="technology">Technology</TabsTrigger>
          </TabsList>

          {Object.keys(diagramTypes).map((type) => (
            <TabsContent key={type} value={type} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="diagram-type">Diagram Type</Label>
                    <Select
                      value={diagramSubType}
                      onValueChange={setDiagramSubType}
                    >
                      <SelectTrigger id="diagram-type">
                        <SelectValue placeholder="Select diagram type" />
                      </SelectTrigger>
                      <SelectContent>
                        {diagramTypes[type as keyof typeof diagramTypes].map(
                          (option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ),
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="diagram-title">Diagram Title</Label>
                    <Input
                      id="diagram-title"
                      placeholder="Enter a title for your diagram"
                      value={diagramTitle}
                      onChange={(e) => setDiagramTitle(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="diagram-data">Description or Data</Label>
                    <Textarea
                      id="diagram-data"
                      placeholder="Describe what you want in your diagram or paste structured data"
                      className="min-h-[200px]"
                      value={diagramData}
                      onChange={(e) => setDiagramData(e.target.value)}
                    />
                  </div>

                  <Button
                    onClick={handleGenerate}
                    className="w-full"
                    disabled={isGenerating || !diagramSubType || !diagramData}
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      "Generate Diagram"
                    )}
                  </Button>
                </div>

                <div className="border rounded-md p-4 flex flex-col">
                  <div className="text-sm font-medium mb-2">Preview</div>
                  <div className="flex-1 flex items-center justify-center bg-slate-50 rounded-md overflow-hidden">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Generated diagram preview"
                        className="max-w-full max-h-[300px] object-contain"
                      />
                    ) : (
                      <div className="text-slate-400 text-center p-8">
                        <Eye className="mx-auto h-12 w-12 mb-2 opacity-50" />
                        <p>Diagram preview will appear here</p>
                      </div>
                    )}
                  </div>

                  {previewUrl && (
                    <div className="mt-4 flex space-x-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={handleSave}
                      >
                        <Save className="mr-2 h-4 w-4" />
                        Save to Repository
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={handleExport}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Export
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4">
        <div className="text-sm text-muted-foreground">
          AI-powered diagram generation for Enterprise Architecture
        </div>
      </CardFooter>
    </Card>
  );
};

export default DiagramGenerator;
