import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Github, FileText, Image, Database } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function About() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">About This Project</h1>
        <p className="text-muted-foreground">Dataset information, model architecture, and downloadable resources</p>
      </div>

      {/* Project Overview */}
      <Card className="rounded-2xl border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle>Project Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Explainable Intrusion Detection System</h3>
            <p className="text-muted-foreground">
              This dashboard presents a comprehensive analysis of machine learning models trained on the CIC-IDS2017 
              network intrusion detection dataset. The project focuses on both model performance and explainability 
              using SHAP (SHapley Additive exPlanations) to provide insights into model decision-making processes.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-primary/10">Machine Learning</Badge>
            <Badge variant="outline" className="bg-accent/10">Explainable AI</Badge>
            <Badge variant="outline" className="bg-success/20">Network Security</Badge>
            <Badge variant="outline" className="bg-info/20">SHAP Analysis</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Dataset Information */}
      <Card className="rounded-2xl border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" />
            Dataset Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <h4 className="font-semibold mb-1">CIC-IDS2017 Dataset</h4>
            <p className="text-sm text-muted-foreground">
              The Canadian Institute for Cybersecurity Intrusion Detection System 2017 (CIC-IDS2017) dataset 
              contains benign and the most up-to-date common attacks, which resembles the true real-world data.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Samples</p>
              <p className="text-xl font-bold text-foreground">259,095</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Features</p>
              <p className="text-xl font-bold text-foreground">81</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Classes</p>
              <p className="text-xl font-bold text-foreground">8</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Balanced</p>
              <p className="text-xl font-bold text-foreground">✓</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Attack Types</h4>
            <div className="flex flex-wrap gap-2">
              <Badge>Benign</Badge>
              <Badge>DDoS</Badge>
              <Badge>DoS</Badge>
              <Badge>Mirai Botnet</Badge>
              <Badge>Port Scan</Badge>
              <Badge>Brute Force</Badge>
              <Badge>Infiltration</Badge>
              <Badge>Web Attack</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Model Architecture */}
      <Card className="rounded-2xl border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle>Transformer Model Architecture</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            The Transformer model employed in this project uses a multi-head self-attention mechanism 
            to capture complex relationships between network traffic features. The architecture consists of:
          </p>
          
          <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
            <li>Input embedding layer with positional encoding</li>
            <li>6 transformer encoder blocks with 8 attention heads</li>
            <li>Feed-forward networks with 512 hidden units</li>
            <li>Layer normalization and dropout for regularization</li>
            <li>Final classification head with softmax activation</li>
          </ul>

          <div className="mt-4 p-4 bg-muted/20 rounded-lg border border-border/50">
            <p className="text-sm font-mono text-foreground">
              Model Parameters: ~2.5M | Training Time: 3.2 hours | Batch Size: 256
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Downloads */}
      <Card className="rounded-2xl border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5 text-primary" />
            Download Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="justify-start h-auto py-4">
              <div className="flex items-start gap-3 w-full">
                <FileText className="h-5 w-5 text-primary mt-1" />
                <div className="text-left">
                  <p className="font-semibold">Classification Reports</p>
                  <p className="text-xs text-muted-foreground">All model reports (ZIP, 2.3 MB)</p>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto py-4">
              <div className="flex items-start gap-3 w-full">
                <Image className="h-5 w-5 text-accent mt-1" />
                <div className="text-left">
                  <p className="font-semibold">SHAP Visualizations</p>
                  <p className="text-xs text-muted-foreground">All SHAP plots (ZIP, 15.7 MB)</p>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto py-4">
              <div className="flex items-start gap-3 w-full">
                <Database className="h-5 w-5 text-success mt-1" />
                <div className="text-left">
                  <p className="font-semibold">Training History</p>
                  <p className="text-xs text-muted-foreground">Metrics CSV (245 KB)</p>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto py-4">
              <div className="flex items-start gap-3 w-full">
                <Github className="h-5 w-5 text-foreground mt-1" />
                <div className="text-left">
                  <p className="font-semibold">Source Code</p>
                  <p className="text-xs text-muted-foreground">View on GitHub</p>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
