import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Download, TrendingUp, Thermometer } from "lucide-react";

export default function Profiles() {
  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Profile Visualization</h1>
            <p className="text-muted-foreground">Analyze depth vs parameter relationships</p>
          </div>
          <Button className="bg-gradient-ocean-depth hover:opacity-90">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4">
          <Select defaultValue="5906308">
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Float ID" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5906308">WMO_5906308</SelectItem>
              <SelectItem value="5906142">WMO_5906142</SelectItem>
              <SelectItem value="5905998">WMO_5905998</SelectItem>
              <SelectItem value="5906089">WMO_5906089</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="latest">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Cycle" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="latest">Latest Cycle</SelectItem>
              <SelectItem value="247">Cycle 247</SelectItem>
              <SelectItem value="246">Cycle 246</SelectItem>
              <SelectItem value="245">Cycle 245</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="temperature">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Parameter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="temperature">Temperature</SelectItem>
              <SelectItem value="salinity">Salinity</SelectItem>
              <SelectItem value="oxygen">Oxygen</SelectItem>
              <SelectItem value="density">Density</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Profile Chart */}
        <Card className="lg:col-span-2 h-[500px] hover:shadow-float transition-wave">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-accent" />
              Temperature vs Depth Profile
            </CardTitle>
            <div className="flex gap-2">
              <Badge variant="secondary">WMO_5906308</Badge>
              <Badge variant="outline">Cycle 247</Badge>
              <Badge variant="outline">Arabian Sea</Badge>
            </div>
          </CardHeader>
          <CardContent className="h-full">
            <div className="relative w-full h-full bg-gradient-surface rounded-lg p-6">
              {/* Simulated chart */}
              <div className="relative w-full h-full">
                {/* Y-axis (Depth) */}
                <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-muted-foreground">
                  <span>0m</span>
                  <span>500m</span>
                  <span>1000m</span>
                  <span>1500m</span>
                  <span>2000m</span>
                </div>
                
                {/* X-axis (Temperature) */}
                <div className="absolute bottom-0 left-8 right-0 flex justify-between text-xs text-muted-foreground">
                  <span>5°C</span>
                  <span>10°C</span>
                  <span>15°C</span>
                  <span>20°C</span>
                  <span>25°C</span>
                  <span>30°C</span>
                </div>

                {/* Chart area */}
                <div className="ml-8 mb-6 h-full relative">
                  <svg className="w-full h-full">
                    {/* Profile curve */}
                    <path 
                      d="M 300 20 Q 280 100 250 180 Q 220 260 200 340 Q 180 420 160 480" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth="3" 
                      fill="none"
                      className="drop-shadow-sm"
                    />
                    {/* Data points */}
                    <circle cx="300" cy="20" r="4" fill="hsl(var(--accent))" />
                    <circle cx="280" cy="100" r="4" fill="hsl(var(--accent))" />
                    <circle cx="250" cy="180" r="4" fill="hsl(var(--accent))" />
                    <circle cx="220" cy="260" r="4" fill="hsl(var(--accent))" />
                    <circle cx="200" cy="340" r="4" fill="hsl(var(--accent))" />
                    <circle cx="180" cy="420" r="4" fill="hsl(var(--accent))" />
                    <circle cx="160" cy="480" r="4" fill="hsl(var(--accent))" />
                  </svg>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Info */}
        <div className="space-y-6">
          <Card className="hover:shadow-float transition-wave">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <Thermometer className="w-4 h-4 text-accent" />
                Profile Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span>Float ID:</span>
                  <span className="font-medium">WMO_5906308</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span className="font-medium">2024-03-15</span>
                </div>
                <div className="flex justify-between">
                  <span>Position:</span>
                  <span className="font-medium">15.2°N, 68.4°E</span>
                </div>
                <div className="flex justify-between">
                  <span>Max Depth:</span>
                  <span className="font-medium">2000m</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-float transition-wave">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-accent" />
                Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span>Surface Temp:</span>
                  <span className="font-medium text-accent">26.8°C</span>
                </div>
                <div className="flex justify-between">
                  <span>Deep Temp:</span>
                  <span className="font-medium">3.2°C</span>
                </div>
                <div className="flex justify-between">
                  <span>Thermocline:</span>
                  <span className="font-medium">150-400m</span>
                </div>
                <div className="flex justify-between">
                  <span>Gradient:</span>
                  <span className="font-medium">-0.08°C/m</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-float transition-wave">
            <CardHeader>
              <CardTitle className="text-sm">Quality Control</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Data Quality: Good</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Position QC: Passed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-sm">Profile QC: Review</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Profiles */}
      <Card className="hover:shadow-float transition-wave">
        <CardHeader>
          <CardTitle>Recent Profiles from WMO_5906308</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { cycle: 247, date: "2024-03-15", temp: "26.8°C", depth: "2000m" },
              { cycle: 246, date: "2024-03-05", temp: "26.2°C", depth: "1950m" },
              { cycle: 245, date: "2024-02-24", temp: "25.9°C", depth: "1980m" },
              { cycle: 244, date: "2024-02-14", temp: "25.5°C", depth: "2000m" },
              { cycle: 243, date: "2024-02-04", temp: "25.8°C", depth: "1850m" },
              { cycle: 242, date: "2024-01-25", temp: "26.1°C", depth: "1920m" },
            ].map((profile) => (
              <Card key={profile.cycle} className="cursor-pointer hover:bg-accent/10 transition-wave">
                <CardContent className="p-4">
                  <div className="text-center space-y-1">
                    <p className="font-medium text-sm">Cycle {profile.cycle}</p>
                    <p className="text-xs text-muted-foreground">{profile.date}</p>
                    <p className="text-xs text-accent font-medium">{profile.temp}</p>
                    <p className="text-xs text-muted-foreground">{profile.depth}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}