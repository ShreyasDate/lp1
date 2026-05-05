
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { CodeSnippet } from "@/data/codeSnippets";
import { toast } from "sonner";
import { Check, FileCode } from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface CodeCardProps {
  snippet: CodeSnippet;
}

const CodeCard: React.FC<CodeCardProps> = ({ snippet }) => {
  const [copied, setCopied] = React.useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      toast.success("Code copied to clipboard!");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy code");
      console.error("Failed to copy code: ", err);
    }
  };

  return (
    <>
      <Card 
        onClick={copyToClipboard} 
        className={cn(
          "w-full h-full flex items-center justify-center p-3 md:p-4 cursor-pointer transition-colors hover:bg-accent dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white relative",
          copied ? "bg-green-600/10 dark:bg-green-900/30" : ""
        )}
      >
        <div className="text-center w-full">
          <p className="font-medium text-xs md:text-sm">{snippet.title}</p>
          {copied && <Check className="mx-auto mt-1 h-3 w-3 md:h-4 md:w-4 text-green-500" />}
          
          <Button 
            variant="ghost" 
            size="sm"
            className="absolute bottom-1 right-1 p-1 h-auto"
            onClick={(e) => {
              e.stopPropagation(); // Prevent card click from firing
              setIsOpen(true);
            }}
          >
            <FileCode className="h-3 w-3 md:h-4 md:w-4" />
          </Button>
        </div>
      </Card>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="w-[95vw] md:w-[90vw] max-w-2xl max-h-[90vh] md:max-h-[85vh] overflow-hidden dark:bg-slate-800 dark:text-white">
          <DialogHeader>
            <DialogTitle className="text-base md:text-lg">{snippet.title}</DialogTitle>
            <DialogDescription className="text-xs dark:text-slate-400">
              Scroll to view full code
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-auto max-h-[40vh] md:max-h-[50vh]">
            <pre className="p-3 md:p-4 bg-slate-900 rounded-md text-white text-xs md:text-sm overflow-x-auto whitespace-pre-wrap">
              <code>{snippet.code}</code>
            </pre>
          </div>
          <div className="flex flex-wrap justify-end gap-2 mt-3 md:mt-4">
            <Button 
              className="text-xs md:text-sm py-1 px-2 md:py-2 md:px-3 h-auto" 
              onClick={() => setIsOpen(false)}
            >
              Close
            </Button>
            <Button 
              className="text-xs md:text-sm py-1 px-2 md:py-2 md:px-3 h-auto"
              onClick={() => {
                copyToClipboard();
                setIsOpen(false);
              }}
              variant="secondary"
            >
              Copy & Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CodeCard;
