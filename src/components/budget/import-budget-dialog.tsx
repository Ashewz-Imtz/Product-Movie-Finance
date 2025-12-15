'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, FileDown } from 'lucide-react';

type ImportBudgetDialogProps = {
  onImport: (data: string) => void;
};

const templateText = `Location, 500000
Talent, 1200000
Camera Dept, 350000`;

export function ImportBudgetDialog({ onImport }: ImportBudgetDialogProps) {
  const [open, setOpen] = useState(false);
  const [csvData, setCsvData] = useState('');

  const handleImportClick = () => {
    if (csvData.trim()) {
      onImport(csvData);
      setOpen(false);
    }
  };

  const handleLoadTemplate = () => {
    setCsvData(templateText);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
            <Upload className='mr-2' />
            Import
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Import Budget</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <Alert className='bg-blue-50 border-blue-200'>
                <AlertDescription className='text-blue-800'>
                    <span className='font-bold'>Format: CSV</span><br />
                    Category Name, Amount (e.g. "Location, 500000")
                </AlertDescription>
            </Alert>
            <Textarea
                placeholder={templateText}
                value={csvData}
                onChange={(e) => setCsvData(e.target.value)}
                rows={5}
                className="font-mono text-sm"
            />
        </div>
        <DialogFooter className='justify-between'>
            <Button variant="ghost" onClick={handleLoadTemplate}>
                <FileDown className='mr-2' />
                Load Template
            </Button>
            <div className='flex gap-2'>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={handleImportClick}>Import</Button>
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
