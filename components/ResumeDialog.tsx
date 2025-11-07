import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Resume } from './Resume';
import { PortfolioButton } from './PortfolioButton';
import { Download, Eye } from 'lucide-react';
import { downloadResume } from '../utils/downloadResume';

interface ResumeDialogProps {
  children: React.ReactNode;
}

export function ResumeDialog({ children }: ResumeDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleDownload = async () => {
    await downloadResume();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-[95vw] w-[900px] max-h-[90vh] overflow-y-auto bg-[var(--bg-secondary)]">
        <DialogHeader className="sticky top-0 bg-[var(--bg-secondary)] z-10 pb-4 border-b border-[var(--border)]">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-h2">My Resume</DialogTitle>
            <PortfolioButton
              variant="primary"
              size="sm"
              onClick={handleDownload}
            >
              <Download size={16} />
              Download PDF
            </PortfolioButton>
          </div>
        </DialogHeader>
        
        <div className="py-6 flex justify-center bg-gray-100">
          <div className="transform scale-90 origin-top">
            <Resume />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
