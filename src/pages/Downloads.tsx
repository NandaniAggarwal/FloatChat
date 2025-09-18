import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Database, Archive, Calendar } from "lucide-react";

export default function Downloads() {
  const downloadHistory = [
    {
      id: "1",
      filename: "argo_profiles_arabian_sea_mar2024.csv",
      format: "CSV",
      size: "2.4 MB",
      date: "2024-03-15",
      status: "completed",
      description: "Temperature and salinity profiles from Arabian Sea region"
    },
    {
      id: "2", 
      filename: "float_5906308_all_cycles.nc",
      format: "NetCDF",
      size: "8.7 MB",
      date: "2024-03-14",
      status: "completed",
      description: "Complete dataset for WMO float 5906308"
    },
    {
      id: "3",
      filename: "bengal_bay_comparison.ascii",
      format: "ASCII",
      size: "1.2 MB", 
      date: "2024-03-13",
      status: "processing",
      description: "Multi-float comparison data for Bay of Bengal"
    },
    {
      id: "4",
      filename: "indian_ocean_monthly_summary.csv",
      format: "CSV",
      size: "5.1 MB",
      date: "2024-03-12",
      status: "completed",
      description: "Monthly aggregated statistics for Indian Ocean basin"
    }
  ];

  const quickExports = [
    {
      title: "Current Session Data",
      description: "Export all data from your current analysis session",
      formats: ["CSV", "NetCDF", "ASCII"],
      icon: Database
    },
    {
      title: "Selected Float Profiles",
      description: "Download profiles for currently selected floats",
      formats: ["CSV", "ASCII"],
      icon: FileText
    },
    {
      title: "Map View Data",
      description: "Export float positions and metadata from current map view",
      formats: ["CSV", "KML"],
      icon: Archive
    },
    {
      title: "Comparison Results",
      description: "Export statistical comparison and plots",
      formats: ["PDF", "CSV"],
      icon: Calendar
    }
  ];

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Downloads & Exports</h1>
        <p className="text-muted-foreground">
          Export oceanographic data in various formats for further analysis
        </p>
      </div>

      {/* Quick Export Options */}
      <Card className="hover:shadow-float transition-wave">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5 text-accent" />
            Quick Export
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quickExports.map((item, index) => (
              <Card key={index} className="bg-gradient-surface border-accent/30 hover:shadow-float transition-wave">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-ocean-depth rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-medium text-foreground">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                        <div className="flex gap-2">
                          {item.formats.map((format) => (
                            <Badge key={format} variant="outline" className="text-xs">
                              {format}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {item.formats.map((format) => (
                        <Button key={format} size="sm" variant="outline" className="text-xs">
                          Export {format}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Download History */}
      <Card className="hover:shadow-float transition-wave">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Archive className="w-5 h-5 text-accent" />
            Download History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {downloadHistory.map((download) => (
              <div 
                key={download.id}
                className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-wave"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-sm text-foreground">{download.filename}</p>
                    <p className="text-xs text-muted-foreground">{download.description}</p>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={download.status === 'completed' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {download.status}
                      </Badge>
                      <Badge variant="outline" className="text-xs">{download.format}</Badge>
                      <span className="text-xs text-muted-foreground">{download.size}</span>
                      <span className="text-xs text-muted-foreground">{download.date}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {download.status === 'completed' && (
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  )}
                  {download.status === 'processing' && (
                    <Button size="sm" variant="outline" disabled>
                      Processing...
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Guidelines */}
      <Card className="bg-gradient-surface border-accent/30 hover:shadow-float transition-wave">
        <CardHeader>
          <CardTitle>Export Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium text-sm mb-2 text-accent">CSV Format</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Tabular data with headers</li>
                <li>• Compatible with Excel, R, Python</li>
                <li>• Best for statistical analysis</li>
                <li>• File size: Small to medium</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-sm mb-2 text-accent">NetCDF Format</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Self-describing scientific data</li>
                <li>• Includes metadata and units</li>
                <li>• Standard for oceanographic data</li>
                <li>• File size: Medium to large</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-sm mb-2 text-accent">ASCII Format</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Plain text format</li>
                <li>• Human-readable</li>
                <li>• Compatible with legacy systems</li>
                <li>• File size: Small</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}