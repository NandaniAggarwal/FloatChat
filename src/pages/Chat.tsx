import { ChatPanel } from "@/components/ChatPanel";

export default function Chat() {
  return (
    <div className="p-6 bg-background min-h-screen">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Ocean Assistant</h1>
          <p className="text-muted-foreground">
            Ask natural language questions about oceanographic data and get instant insights
          </p>
        </div>

        {/* Full-screen chat */}
        <div className="h-[calc(100vh-180px)]">
          <ChatPanel />
        </div>
      </div>
    </div>
  );
}