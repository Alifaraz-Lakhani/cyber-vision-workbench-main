import { KPICard } from "@/components/KPICard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Database, Layers, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { modelResults } from "@/data/modelData";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const chartData = modelResults.map(model => ({
  name: model.name,
  accuracy: (model.accuracy * 100).toFixed(2)
})).sort((a, b) => parseFloat(b.accuracy) - parseFloat(a.accuracy));

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 p-8">
        <h1 className="text-4xl font-bold text-foreground mb-3">
          Explainable IDS Workbench
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          A comprehensive dashboard for analyzing machine learning models trained on network intrusion detection datasets. 
          Explore model performance, feature importance, and SHAP-based explainability insights.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Best Model"
          value="LightGBM"
          subtitle="93.07% Accuracy"
          icon={Trophy}
        />
        <KPICard
          title="Total Samples"
          value="259,095"
          subtitle="Balanced Dataset"
          icon={Database}
        />
        <KPICard
          title="Classes"
          value="8"
          subtitle="Attack Types"
          icon={Layers}
        />
        <KPICard
          title="Avg Performance"
          value="91.24%"
          subtitle="Across All Models"
          icon={TrendingUp}
        />
      </div>

      {/* Model Comparison Chart */}
      <Card className="rounded-2xl border-border/50 bg-card/50 backdrop-blur">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Model Performance Comparison</CardTitle>
          <p className="text-sm text-muted-foreground">Test accuracy across all trained models</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                stroke="hsl(var(--muted-foreground))"
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                tick={{ fontSize: 12 }}
                domain={[85, 95]}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
                formatter={(value) => [`${value}%`, "Accuracy"]}
              />
              <Bar dataKey="accuracy" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="rounded-2xl border-border/50 bg-card/50 backdrop-blur hover:border-primary/30 transition-colors">
          <CardHeader>
            <CardTitle className="text-xl">Dataset Overview</CardTitle>
            <p className="text-sm text-muted-foreground">
              Explore the CIC-IDS2017 dataset with 81 features and 8 attack classes
            </p>
          </CardHeader>
          <CardContent>
            <Link to="/dataset">
              <Button className="w-full">View Dataset Details</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/50 bg-card/50 backdrop-blur hover:border-primary/30 transition-colors">
          <CardHeader>
            <CardTitle className="text-xl">Model Reports</CardTitle>
            <p className="text-sm text-muted-foreground">
              Detailed classification reports and confusion matrices for all models
            </p>
          </CardHeader>
          <CardContent>
            <Link to="/reports">
              <Button className="w-full">View Model Reports</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
