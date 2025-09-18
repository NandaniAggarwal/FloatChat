import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Filter, MapPin, Waves } from "lucide-react";

export default function Map() {
  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header with Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Interactive Ocean Map</h1>
            <p className="text-muted-foreground">Explore ARGO float positions and trajectories</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Time Range
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-4">
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="arabian">Arabian Sea</SelectItem>
              <SelectItem value="bengal">Bay of Bengal</SelectItem>
              <SelectItem value="indian">Indian Ocean</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="active">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active Floats</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="all">All Floats</SelectItem>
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
              <SelectItem value="pressure">Pressure</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Map and Legend */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Map */}
        <Card className="lg:col-span-3 h-[600px] hover:shadow-float transition-wave">
          <CardContent className="p-0 h-full">
            <div className="relative w-full h-full bg-gradient-deep rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30"></div>
              
              {/* Simulated map interface */}
              <div className="absolute inset-0 p-6">
                <div className="w-full h-full relative">
                  {/* Simulated continents */}
                  <div className="absolute top-1/4 left-1/4 w-32 h-20 bg-muted/40 rounded-lg"></div>
                  <div className="absolute top-1/3 right-1/4 w-24 h-16 bg-muted/40 rounded-lg"></div>
                  
                  {/* Float positions with animations */}
                  <div className="absolute top-1/3 left-1/2 group cursor-pointer">
                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                    <div className="hidden group-hover:block absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs p-2 rounded whitespace-nowrap">
                      WMO_5906308 - Temp: 24.3°C
                    </div>
                  </div>
                  
                  <div className="absolute top-1/2 left-1/3 group cursor-pointer">
                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse delay-300"></div>
                    <div className="hidden group-hover:block absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs p-2 rounded whitespace-nowrap">
                      WMO_5906142 - Temp: 25.1°C
                    </div>
                  </div>
                  
                  <div className="absolute top-2/3 right-1/3 group cursor-pointer">
                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse delay-700"></div>
                    <div className="hidden group-hover:block absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs p-2 rounded whitespace-nowrap">
                      WMO_5905998 - Temp: 23.8°C
                    </div>
                  </div>

                  {/* Trajectory lines */}
                  <svg className="absolute inset-0 w-full h-full">
                    <path 
                      d="M 200 150 Q 250 200 300 250" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth="2" 
                      fill="none" 
                      strokeDasharray="5,5"
                      className="opacity-60"
                    />
                    <path 
                      d="M 150 200 Q 200 250 280 300" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth="2" 
                      fill="none" 
                      strokeDasharray="5,5"
                      className="opacity-60"
                    />
                  </svg>
                </div>
              </div>

              {/* Map controls */}
              <div className="absolute top-4 right-4 space-y-2">
                <Button size="sm" variant="secondary" className="w-10 h-10 p-0">+</Button>
                <Button size="sm" variant="secondary" className="w-10 h-10 p-0">-</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Legend and Info */}
        <div className="space-y-6">
          <Card className="hover:shadow-float transition-wave">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-accent" />
                Legend
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="text-sm">Active Float</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-muted-foreground rounded-full opacity-50"></div>
                <span className="text-sm">Inactive Float</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-accent opacity-60"></div>
                <span className="text-sm">Trajectory</span>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-float transition-wave">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <Waves className="w-4 h-4 text-accent" />
                Selected Float
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <p className="font-medium text-sm">WMO_5906308</p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="secondary" className="text-xs">Active</Badge>
                  <Badge variant="outline" className="text-xs">Arabian Sea</Badge>
                </div>
              </div>
              <div className="text-xs space-y-1">
                <p>Last Position: 15.2°N, 68.4°E</p>
                <p>Last Profile: 2 hours ago</p>
                <p>Max Depth: 2000m</p>
                <p>Temperature: 24.3°C (surface)</p>
                <p>Salinity: 36.2 PSU</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-float transition-wave">
            <CardHeader>
              <CardTitle className="text-sm">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Visible Floats:</span>
                <span className="font-medium">47</span>
              </div>
              <div className="flex justify-between">
                <span>Active Today:</span>
                <span className="font-medium">38</span>
              </div>
              <div className="flex justify-between">
                <span>Temperature Range:</span>
                <span className="font-medium">18-28°C</span>
              </div>
              <div className="flex justify-between">
                <span>Avg Depth:</span>
                <span className="font-medium">1,850m</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}