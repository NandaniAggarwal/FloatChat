import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GitCompare, Download, BarChart3 } from "lucide-react";

export default function Compare() {
  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Profile Comparison</h1>
            <p className="text-muted-foreground">Side-by-side analysis of oceanographic profiles</p>
          </div>
          <Button className="bg-gradient-ocean-depth hover:opacity-90">
            <Download className="w-4 h-4 mr-2" />
            Export Comparison
          </Button>
        </div>

        {/* Comparison Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-gradient-surface border-accent/30">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="w-4 h-4 bg-primary rounded"></div>
                Profile A
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Select defaultValue="5906308">
                  <SelectTrigger>
                    <SelectValue placeholder="Float ID" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5906308">WMO_5906308</SelectItem>
                    <SelectItem value="5906142">WMO_5906142</SelectItem>
                    <SelectItem value="5905998">WMO_5905998</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="247">
                  <SelectTrigger>
                    <SelectValue placeholder="Cycle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="247">Cycle 247</SelectItem>
                    <SelectItem value="246">Cycle 246</SelectItem>
                    <SelectItem value="245">Cycle 245</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="text-sm space-y-1">
                <p><strong>Date:</strong> 2024-03-15</p>
                <p><strong>Position:</strong> 15.2°N, 68.4°E</p>
                <p><strong>Region:</strong> Arabian Sea</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-surface border-accent/30">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="w-4 h-4 bg-accent rounded"></div>
                Profile B
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Select defaultValue="5906142">
                  <SelectTrigger>
                    <SelectValue placeholder="Float ID" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5906308">WMO_5906308</SelectItem>
                    <SelectItem value="5906142">WMO_5906142</SelectItem>
                    <SelectItem value="5905998">WMO_5905998</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="156">
                  <SelectTrigger>
                    <SelectValue placeholder="Cycle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="156">Cycle 156</SelectItem>
                    <SelectItem value="155">Cycle 155</SelectItem>
                    <SelectItem value="154">Cycle 154</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="text-sm space-y-1">
                <p><strong>Date:</strong> 2024-03-14</p>
                <p><strong>Position:</strong> 18.7°N, 87.2°E</p>
                <p><strong>Region:</strong> Bay of Bengal</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperature Comparison */}
        <Card className="h-[400px] hover:shadow-float transition-wave">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-accent" />
              Temperature Comparison
            </CardTitle>
          </CardHeader>
          <CardContent className="h-full">
            <div className="relative w-full h-full bg-gradient-surface rounded-lg p-4">
              <div className="relative w-full h-full">
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-muted-foreground">
                  <span>0m</span>
                  <span>500m</span>
                  <span>1000m</span>
                  <span>1500m</span>
                  <span>2000m</span>
                </div>
                
                {/* Chart area */}
                <div className="ml-8 h-full relative">
                  <svg className="w-full h-full">
                    {/* Profile A */}
                    <path 
                      d="M 250 20 Q 230 80 210 140 Q 190 200 170 280 Q 150 340 130 380" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth="3" 
                      fill="none"
                    />
                    {/* Profile B */}
                    <path 
                      d="M 280 15 Q 260 75 240 135 Q 220 195 200 275 Q 180 335 160 375" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth="3" 
                      fill="none"
                      strokeDasharray="5,5"
                    />
                  </svg>
                </div>
              </div>
              
              {/* Legend */}
              <div className="absolute top-4 right-4 space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-1 bg-primary"></div>
                  <span>Profile A</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-1 bg-accent"></div>
                  <span>Profile B</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Salinity Comparison */}
        <Card className="h-[400px] hover:shadow-float transition-wave">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-accent" />
              Salinity Comparison
            </CardTitle>
          </CardHeader>
          <CardContent className="h-full">
            <div className="relative w-full h-full bg-gradient-surface rounded-lg p-4">
              <div className="relative w-full h-full">
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-muted-foreground">
                  <span>0m</span>
                  <span>500m</span>
                  <span>1000m</span>
                  <span>1500m</span>
                  <span>2000m</span>
                </div>
                
                {/* Chart area */}
                <div className="ml-8 h-full relative">
                  <svg className="w-full h-full">
                    {/* Profile A */}
                    <path 
                      d="M 200 20 Q 220 80 240 140 Q 260 200 280 280 Q 300 340 320 380" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth="3" 
                      fill="none"
                    />
                    {/* Profile B */}
                    <path 
                      d="M 180 15 Q 200 75 220 135 Q 240 195 260 275 Q 280 335 300 375" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth="3" 
                      fill="none"
                      strokeDasharray="5,5"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Comparison Statistics */}
      <Card className="hover:shadow-float transition-wave">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-accent" />
            Statistical Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Temperature Stats */}
            <div>
              <h4 className="font-medium text-sm mb-3 text-accent">Temperature</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Surface Diff:</span>
                  <span className="font-medium">+1.2°C</span>
                </div>
                <div className="flex justify-between">
                  <span>Deep Diff:</span>
                  <span className="font-medium">-0.3°C</span>
                </div>
                <div className="flex justify-between">
                  <span>Max Gradient A:</span>
                  <span className="font-medium">-0.08°C/m</span>
                </div>
                <div className="flex justify-between">
                  <span>Max Gradient B:</span>
                  <span className="font-medium">-0.06°C/m</span>
                </div>
              </div>
            </div>

            {/* Salinity Stats */}
            <div>
              <h4 className="font-medium text-sm mb-3 text-accent">Salinity</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Surface Diff:</span>
                  <span className="font-medium">-0.8 PSU</span>
                </div>
                <div className="flex justify-between">
                  <span>Deep Diff:</span>
                  <span className="font-medium">+0.2 PSU</span>
                </div>
                <div className="flex justify-between">
                  <span>Halocline A:</span>
                  <span className="font-medium">100-300m</span>
                </div>
                <div className="flex justify-between">
                  <span>Halocline B:</span>
                  <span className="font-medium">80-250m</span>
                </div>
              </div>
            </div>

            {/* General Stats */}
            <div>
              <h4 className="font-medium text-sm mb-3 text-accent">General</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Distance:</span>
                  <span className="font-medium">1,247 km</span>
                </div>
                <div className="flex justify-between">
                  <span>Time Diff:</span>
                  <span className="font-medium">1 day</span>
                </div>
                <div className="flex justify-between">
                  <span>Correlation:</span>
                  <span className="font-medium">0.87</span>
                </div>
                <div className="flex justify-between">
                  <span>Similarity:</span>
                  <span className="font-medium">74%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Comparison Presets */}
      <Card className="hover:shadow-float transition-wave">
        <CardHeader>
          <CardTitle>Quick Comparisons</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Arabian Sea vs Bay of Bengal", region: "Regional", profiles: "Latest" },
              { title: "Seasonal Comparison", region: "Same Float", profiles: "Mar vs Sep" },
              { title: "Depth Layer Analysis", region: "Multi-Float", profiles: "Surface" },
              { title: "Temporal Trend", region: "Same Location", profiles: "Time Series" },
            ].map((preset, index) => (
              <Card key={index} className="cursor-pointer hover:bg-accent/10 transition-wave border-accent/20">
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <h5 className="font-medium text-sm">{preset.title}</h5>
                    <div className="space-y-1">
                      <Badge variant="outline" className="text-xs">{preset.region}</Badge>
                      <p className="text-xs text-muted-foreground">{preset.profiles}</p>
                    </div>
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