import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { modelResults } from "@/data/modelData";
import { ModelReportModal } from "@/components/ModelReportModal";
import { ArrowUpDown } from "lucide-react";

export default function Reports() {
  const [selectedModel, setSelectedModel] = useState<typeof modelResults[0] | null>(null);
  const [sortBy, setSortBy] = useState<"accuracy" | "f1">("accuracy");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const sortedModels = [...modelResults].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];
    return sortOrder === "desc" ? bValue - aValue : aValue - bValue;
  });

  const handleSort = (column: "accuracy" | "f1") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "desc" ? "asc" : "desc");
    } else {
      setSortBy(column);
      setSortOrder("desc");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Model Reports</h1>
        <p className="text-muted-foreground">Comprehensive classification reports for all trained models</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Best Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">93.07%</p>
            <p className="text-sm text-muted-foreground mt-1">LightGBM</p>
          </CardContent>
        </Card>
        
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Best F1-Score</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">0.9304</p>
            <p className="text-sm text-muted-foreground mt-1">LightGBM</p>
          </CardContent>
        </Card>
        
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Models Trained</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">6</p>
            <p className="text-sm text-muted-foreground mt-1">All models evaluated</p>
          </CardContent>
        </Card>
      </div>

      {/* Model Comparison Table */}
      <Card className="rounded-2xl border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle>Model Performance Comparison</CardTitle>
          <p className="text-sm text-muted-foreground">Click on any model to view detailed classification report</p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px]">#</TableHead>
                <TableHead>Model Name</TableHead>
                <TableHead className="cursor-pointer" onClick={() => handleSort("accuracy")}>
                  <div className="flex items-center gap-2">
                    Test Accuracy
                    <ArrowUpDown className="h-4 w-4" />
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer" onClick={() => handleSort("f1")}>
                  <div className="flex items-center gap-2">
                    Macro F1-Score
                    <ArrowUpDown className="h-4 w-4" />
                  </div>
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedModels.map((model, idx) => (
                <TableRow key={model.name} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{idx + 1}</TableCell>
                  <TableCell className="font-semibold">{model.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-primary/10 border-primary/20">
                      {(model.accuracy * 100).toFixed(2)}%
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-accent/10 border-accent/20">
                      {model.f1.toFixed(4)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-success/20 text-success">
                      Trained
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedModel(model)}
                    >
                      View Report
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Model Report Modal */}
      {selectedModel && (
        <ModelReportModal
          open={!!selectedModel}
          onOpenChange={(open) => !open && setSelectedModel(null)}
          model={selectedModel}
        />
      )}
    </div>
  );
}
