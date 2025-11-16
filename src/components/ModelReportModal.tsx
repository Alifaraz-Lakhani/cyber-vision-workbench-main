import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ModelReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  model: {
    name: string;
    accuracy: number;
    f1: number;
    report: string;
  };
}

export function ModelReportModal({ open, onOpenChange, model }: ModelReportModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{model.name} - Classification Report</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-primary/10 border-primary/20">
              Accuracy: {(model.accuracy * 100).toFixed(2)}%
            </Badge>
            <Badge variant="outline" className="bg-accent/10 border-accent/20">
              Macro F1: {model.f1.toFixed(4)}
            </Badge>
          </div>
          
          <ScrollArea className="h-[400px] w-full rounded-xl border border-border p-4 bg-muted/20">
            <pre className="text-xs font-mono text-foreground whitespace-pre-wrap">
              {model.report}
            </pre>
          </ScrollArea>
          
          <div className="rounded-xl border border-border p-4 bg-card/50">
            <p className="text-sm text-muted-foreground mb-2">Confusion Matrix</p>
            <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
              <p className="text-sm text-muted-foreground">Confusion matrix visualization</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
