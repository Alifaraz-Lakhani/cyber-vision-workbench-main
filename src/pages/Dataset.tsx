import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const classDistribution = [
  { name: "Benign", value: 32387, color: "hsl(var(--primary))" },
  { name: "DDoS", value: 32387, color: "hsl(var(--accent))" },
  { name: "DoS", value: 32387, color: "hsl(142 76% 45%)" },
  { name: "Mirai Bot", value: 32387, color: "hsl(38 92% 50%)" },
  { name: "PortScan", value: 32387, color: "hsl(270 80% 60%)" },
  { name: "Brute Force", value: 32387, color: "hsl(0 72% 51%)" },
  { name: "Infiltration", value: 32387, color: "hsl(195 100% 50%)" },
  { name: "Web Attack", value: 32387, color: "hsl(330 80% 60%)" },
];

const featureCategories = [
  { category: "Packet Metrics", value: 85 },
  { category: "Byte Metrics", value: 90 },
  { category: "Timing Metrics", value: 75 },
  { category: "Flow Metrics", value: 80 },
  { category: "Header Metrics", value: 70 },
];

const topFeatures = [
  "fwd_pkt_len_mean", "bwd_pkt_len_mean", "flow_duration", "fwd_iat_mean", "bwd_iat_mean",
  "pkt_len_variance", "fwd_header_len", "bwd_header_len", "flow_iat_mean", "down_up_ratio",
  "fwd_pkt_len_max", "bwd_pkt_len_max", "flow_byte_rate", "fwd_pkt_rate", "bwd_pkt_rate",
  "active_mean", "idle_mean", "fwd_psh_flags", "bwd_psh_flags", "fwd_urg_flags"
];

export default function Dataset() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dataset Overview</h1>
        <p className="text-muted-foreground">CIC-IDS2017 Network Intrusion Detection Dataset</p>
      </div>

      {/* Dataset Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Total Samples</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">259,095</p>
          </CardContent>
        </Card>
        
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Features</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">81</p>
          </CardContent>
        </Card>
        
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Engineered Features</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">10</p>
          </CardContent>
        </Card>
        
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Classes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">8</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Distribution */}
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Class Distribution</CardTitle>
            <p className="text-sm text-muted-foreground">Perfectly balanced using undersampling</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={classDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {classDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Feature Categories */}
        <Card className="rounded-2xl border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Feature Categories</CardTitle>
            <p className="text-sm text-muted-foreground">Relative importance by category</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={featureCategories}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis 
                  dataKey="category" 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 12 }}
                />
                <PolarRadiusAxis stroke="hsl(var(--muted-foreground))" />
                <Radar 
                  name="Importance" 
                  dataKey="value" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary))" 
                  fillOpacity={0.3} 
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Preprocessing Info */}
      <Card className="rounded-2xl border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle>Data Preprocessing</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Sampling Strategy</h4>
              <p className="text-sm text-muted-foreground">
                Perfect undersampling applied to balance all classes. Each class contains exactly 32,387 samples.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Feature Engineering</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Packet Ratios</Badge>
                <Badge variant="outline">Byte Rates</Badge>
                <Badge variant="outline">Flow Metrics</Badge>
                <Badge variant="outline">Timing Features</Badge>
                <Badge variant="outline">Header Statistics</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Features */}
      <Card className="rounded-2xl border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle>Top 20 Features</CardTitle>
          <p className="text-sm text-muted-foreground">Most important features in the dataset</p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Feature Name</TableHead>
                <TableHead>Category</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topFeatures.map((feature, idx) => (
                <TableRow key={feature}>
                  <TableCell className="font-medium">{idx + 1}</TableCell>
                  <TableCell className="font-mono text-sm">{feature}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {feature.includes("fwd") || feature.includes("bwd") ? "Directional" : 
                       feature.includes("pkt") ? "Packet" :
                       feature.includes("flow") ? "Flow" : "Other"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
