import { TrendingUp, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Card } from './ui/card';

interface StatsPanelProps {
  totalReports: number;
  pendingReports: number;
  resolvedReports: number;
  avgResponseTime: string;
}

export function StatsPanel({ totalReports, pendingReports, resolvedReports, avgResponseTime }: StatsPanelProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="p-4 bg-[#EEF2FF] border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#C7D2FE] rounded-lg">
            <TrendingUp className="w-5 h-5 text-[#4F46E5]" />
          </div>
          <div>
            <p className="text-muted-foreground">Total Reports</p>
            <p className="mt-1">{totalReports}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-[#FEF3C7] border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#FDE68A] rounded-lg">
            <Clock className="w-5 h-5 text-[#D97706]" />
          </div>
          <div>
            <p className="text-muted-foreground">Pending</p>
            <p className="mt-1">{pendingReports}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-[#D1FAE5] border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#A7F3D0] rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-[#047857]" />
          </div>
          <div>
            <p className="text-muted-foreground">Resolved</p>
            <p className="mt-1">{resolvedReports}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-[#F5F3FF] border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#E0CFFC] rounded-lg">
            <AlertTriangle className="w-5 h-5 text-[#7C3AED]" />
          </div>
          <div>
            <p className="text-muted-foreground">Avg Response</p>
            <p className="mt-1">{avgResponseTime}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
