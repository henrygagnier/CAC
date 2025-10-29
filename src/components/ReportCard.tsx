import { MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Report {
  id: string;
  image: string;
  category: string;
  location: string;
  time: string;
  status: 'pending' | 'reviewed' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
}

interface ReportCardProps {
  report: Report;
}

const categoryColors: Record<string, string> = {
  'sidewalk': 'bg-[#FFC9C9] text-[#DC2626] border-[#FFC9C9]',
  'streetlight': 'bg-[#FFE4B5] text-[#D97706] border-[#FFE4B5]',
  'playground': 'bg-[#B5DEFF] text-[#2563EB] border-[#B5DEFF]',
  'other': 'bg-[#E0CFFC] text-[#7C3AED] border-[#E0CFFC]',
};

const priorityColors: Record<string, string> = {
  'low': 'bg-[#C7F0DB] text-[#047857] border-[#C7F0DB]',
  'medium': 'bg-[#FEF3C7] text-[#D97706] border-[#FEF3C7]',
  'high': 'bg-[#FFC9C9] text-[#DC2626] border-[#FFC9C9]',
};

const statusColors: Record<string, string> = {
  'pending': 'bg-[#E5E7EB] text-[#6B7280] border-[#E5E7EB]',
  'reviewed': 'bg-[#DBEAFE] text-[#2563EB] border-[#DBEAFE]',
  'in-progress': 'bg-[#FED7AA] text-[#EA580C] border-[#FED7AA]',
  'resolved': 'bg-[#C7F0DB] text-[#047857] border-[#C7F0DB]',
};

export function ReportCard({ report }: ReportCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow duration-300 border bg-white">
      <div className="flex gap-4 p-4">
        <div className="flex-shrink-0">
          <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted">
            <ImageWithFallback
              src={report.image}
              alt={`${report.category} issue`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <Badge className={categoryColors[report.category] || categoryColors.other}>
                {report.category}
              </Badge>
              <Badge className={priorityColors[report.priority]}>
                {report.priority} priority
              </Badge>
            </div>
            <Badge className={statusColors[report.status]}>
              {report.status === 'resolved' && <CheckCircle2 className="w-3 h-3 mr-1" />}
              {report.status}
            </Badge>
          </div>
          
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{report.location}</span>
            </div>
            
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4 flex-shrink-0" />
              <span>{report.time}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
