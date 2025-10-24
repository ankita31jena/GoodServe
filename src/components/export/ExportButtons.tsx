import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { exportToCSV, exportToPDF } from "@/utils/exportUtils";

interface ExportButtonsProps {
  data: any[];
  filename: string;
}

export const ExportButtons = ({ data, filename }: ExportButtonsProps) => {
  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => exportToCSV(data, filename)}
        disabled={!data || data.length === 0}
      >
        <Download className="h-4 w-4 mr-2" />
        Export CSV
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => exportToPDF(data, filename)}
        disabled={!data || data.length === 0}
      >
        <FileText className="h-4 w-4 mr-2" />
        Export TXT
      </Button>
    </div>
  );
};
