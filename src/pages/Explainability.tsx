import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { topFeatures } from "@/data/modelData";
import { Brain, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const samplePredictions = [
  { id: 1, actualClass: "DDoS", predictedClass: "DDoS", confidence: 0.97 },
  { id: 2, actualClass: "Benign", predictedClass: "Benign", confidence: 0.95 },
  { id: 3, actualClass: "PortScan", predictedClass: "PortScan", confidence: 0.92 },
  { id: 4, actualClass: "DoS", predictedClass: "DoS", confidence: 0.89 },
  { id: 5, actualClass: "Web Attack", predictedClass: "Web Attack", confidence: 0.94 },
];

export default function Explainability() {
  const [selectedModel, setSelectedModel] = useState("LightGBM");
  const [selectedPrediction, setSelectedPrediction] = useState<number | null>(null);

  const chartData = topFeatures.map(f => ({
    name: f.name.replace(/_/g, " "),
    importance: f.importance
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Explainability (XAI Hub)</h1>
        <p className="text-muted-foreground">SHAP-based feature importance and local explanations</p>
      </div>

      {/* Model Selector */}
      <Card className="rounded-2xl border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            Select Model
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedModel} onValueChange={setSelectedModel}>
            <SelectTrigger className="w-full md:w-[300px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="LightGBM">LightGBM</SelectItem>
              <SelectItem value="XGBoost">XGBoost</SelectItem>
              <SelectItem value="Random Forest">Random Forest</SelectItem>
              <SelectItem value="Transformer">Transformer</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Global SHAP Visualizations */}
      {/* Global SHAP Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* SHAP Summary Bar Plot */}
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>SHAP Summary Bar Plot</CardTitle>
            <p className="text-sm text-muted-foreground">Global feature importance</p>
          </CardHeader>
          <CardContent>
            <img
              src={
                selectedModel === "LightGBM"
                  ? "/assets/reports/shap_summary_bar_lightgbm.png"
                  : selectedModel === "XGBoost"
                  ? "/assets/reports/shap_summary_bar_xgboost.png"
                  : selectedModel === "Random Forest"
                  ? "/assets/reports/shap_summary_bar_random_forest.png"
                  : "/assets/reports/shap_summary_plot_bar.png"
              }
              alt="SHAP Summary Bar Plot"
              className="rounded-xl border border-border/50 w-full"
            />
          </CardContent>
        </Card>

        {/* SHAP Summary Dot Plot */}
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>SHAP Summary Dot Plot</CardTitle>
            <p className="text-sm text-muted-foreground">Feature impact distribution</p>
          </CardHeader>
          <CardContent>
            <img
              src={
                selectedModel === "LightGBM"
                  ? "/assets/reports/shap_summary_dot_lightgbm.png"
                  : selectedModel === "XGBoost"
                  ? "/assets/reports/shap_summary_dot_xgboost.png"
                  : selectedModel === "Random Forest"
                  ? "/assets/reports/shap_summary_dot_random_forest.png"
                  : "/assets/reports/shap_summary_plot_dot.png"
              }
              alt="SHAP Summary Dot Plot"
              className="rounded-xl border border-border/50 w-full"
            />
          </CardContent>
        </Card>

      </div>


      {/* Feature Importance Chart */}
      <Card className="rounded-2xl border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Top 15 Most Important Features
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            SHAP feature importance extracted from model output
          </p>
        </CardHeader>
        <CardContent>
          <img
            src="/assets/reports/shap_summary_bar_lightgbm.png"
            alt="Top 15 Important Features"
            className="rounded-xl border border-border/50 w-full"
          />
        </CardContent>
      </Card>


      {/* Local Explanations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Sample Predictions</CardTitle>
            <p className="text-sm text-muted-foreground">Click a row to view SHAP waterfall plot</p>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Actual</TableHead>
                  <TableHead>Predicted</TableHead>
                  <TableHead>Confidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {samplePredictions.map((pred) => (
                  <TableRow 
                    key={pred.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedPrediction(pred.id)}
                  >
                    <TableCell className="font-medium">{pred.id}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{pred.actualClass}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-primary/10">{pred.predictedClass}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{(pred.confidence * 100).toFixed(0)}%</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>SHAP Waterfall Plot</CardTitle>
            <p className="text-sm text-muted-foreground">
              {selectedPrediction
                ? `Local explanation for sample #${selectedPrediction}`
                : "Select a sample to view"}
            </p>
          </CardHeader>

          <CardContent>
            <div className="h-auto rounded-lg flex flex-col items-center justify-center border border-border/50 p-4">

              {!selectedPrediction ? (
                <p className="text-sm text-muted-foreground">
                  Click on a sample prediction to view its SHAP explanation
                </p>
              ) : (
                <>
                  {/* PICK THE CORRECT WATERFALL IMAGE */}
                  <img
                    src={
                      selectedModel === "LightGBM"
                        ? "/assets/reports/shap_waterfall_ddos_lightgbm.png"
                        : selectedModel === "XGBoost"
                        ? "/assets/reports/shap_waterfall_ddos_xgboost.png"
                        : selectedModel === "Random Forest"
                        ? "/assets/reports/shap_waterfall_ddos_random_forest.png"
                        : "/assets/reports/shap_waterfall_plot_ddos_instance_4.png"
                    }
                    alt="SHAP Waterfall Plot"
                    className="rounded-xl border border-border/50 w-full mb-4"
                  />

                  <div className="text-sm text-foreground space-y-2 max-w-md">
                    <p className="font-semibold">Explanation:</p>
                    <p className="text-muted-foreground">
                      Model: <span className="text-primary font-medium">{selectedModel}</span><br />
                      Predicted:{" "}
                      <span className="text-primary font-medium">
                        {samplePredictions.find(p => p.id === selectedPrediction)?.predictedClass}
                      </span>
                    </p>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
