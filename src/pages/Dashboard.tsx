import { 
  Activity, 
  MapPin, 
  Thermometer, 
  Droplets,
  TrendingUp,
  Globe
} from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { ChatPanel } from "@/components/ChatPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Ocean Data Dashboard</h1>
        <p className="text-muted-foreground">
          Real-time insights from ARGO float network and oceanographic monitoring
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Floats"
          value="3,847"
          subtitle="Global network"
          icon={Activity}
          trend={{ value: 2.4, isPositive: true }}
          gradient
        />
        <StatCard
          title="Latest Profiles"
          value="127"
          subtitle="Last 24 hours"
          icon={TrendingUp}
          trend={{ value: 8.1, isPositive: true }}
        />
        <StatCard
          title="Coverage Area"
          value="89%"
          subtitle="Indian Ocean"
          icon={Globe}
          trend={{ value: 1.2, isPositive: true }}
        />
        <StatCard
          title="Avg Temperature"
          value="24.3°C"
          subtitle="Surface level"
          icon={Thermometer}
          trend={{ value: 0.8, isPositive: false }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coverage Map */}
        <div className="lg:col-span-2">
          <Card className="h-[400px] hover:shadow-float transition-wave">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent" />
                Global Float Coverage
              </CardTitle>
            </CardHeader>
            <CardContent className="h-full">
              <div className="relative w-full h-full bg-gradient-deep rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <Globe className="w-16 h-16 text-accent mx-auto animate-wave" />
                    <p className="text-white/80 font-medium">Interactive Map</p>
                    <p className="text-white/60 text-sm">Click Map in sidebar to explore</p>
                  </div>
                </div>
                
                {/* Simulated float positions */}
                <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-accent rounded-full animate-pulse delay-300"></div>
                <div className="absolute top-3/4 right-1/3 w-2 h-2 bg-accent rounded-full animate-pulse delay-700"></div>
                <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-accent rounded-full animate-pulse delay-1000"></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="hover:shadow-float transition-wave">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-accent" />
              Recent Profiles
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { id: "WMO_5906308", location: "Arabian Sea", depth: "2000m", time: "2 hours ago" },
              { id: "WMO_5906142", location: "Bay of Bengal", depth: "1850m", time: "4 hours ago" },
              { id: "WMO_5905998", location: "Indian Ocean", depth: "1950m", time: "6 hours ago" },
              { id: "WMO_5906089", location: "Maldives Basin", depth: "1700m", time: "8 hours ago" },
            ].map((profile, index) => (
              <div 
                key={profile.id} 
                className="flex justify-between items-center p-3 bg-muted/50 rounded-lg hover:bg-muted transition-wave"
              >
                <div>
                  <p className="font-medium text-sm text-foreground">{profile.id}</p>
                  <p className="text-xs text-muted-foreground">{profile.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-accent font-medium">{profile.depth}</p>
                  <p className="text-xs text-muted-foreground">{profile.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Chat Assistant */}
      <div className="h-[400px]">
        <ChatPanel />
      </div>
    </div>
  );
}