import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Select } from './ui/Select';
import { Textarea } from './ui/Textarea';
import { Button } from './ui/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { UploadCloud, CheckCircle2, ExternalLink } from 'lucide-react';
import { db } from '../services/dataFoundation';
import { useAppContext } from '../App';

export function AcceleratorForm() {
  const { t } = useLanguage();
  const { showToast } = useAppContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [dealRoomUrl, setDealRoomUrl] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    startupName: '',
    domain: '',
    financialMetrics: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // 1. Call the mock backend service
      const response = await db.submitApplication({
        startupName: formData.startupName,
        domain: formData.domain,
        financialMetrics: formData.financialMetrics,
      });

      // 2. Handle Success
      setDealRoomUrl(response.dealRoomUrl);
      setIsSuccess(true);
      showToast({ message: 'Application submitted successfully!', type: 'success' });
      
      // 3. Reset form
      setFormData({
        startupName: '',
        domain: '',
        financialMetrics: '',
      });
    } catch (error) {
      console.error("Submission failed:", error);
      showToast({ message: 'Failed to submit application. Please try again.', type: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <Card className="w-full max-w-2xl mx-auto border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
          <h3 className="text-xl font-semibold text-emerald-900 dark:text-emerald-100 mb-2">
            {t('accel.success')}
          </h3>
          {dealRoomUrl && (
            <div className="mt-4 p-4 bg-white dark:bg-zinc-900 rounded-lg border border-emerald-100 dark:border-emerald-800/30 flex items-center gap-3">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Deal Room Provisioned:</span>
              <a href={dealRoomUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-kkm-blue-light hover:underline flex items-center gap-1">
                {dealRoomUrl} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
          <Button variant="outline" onClick={() => setIsSuccess(false)} className="mt-8">
            Submit Another Application
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">{t('accel.title')}</CardTitle>
        <CardDescription>{t('accel.desc')}</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          
          <div className="space-y-2">
            <Label htmlFor="startupName">{t('accel.startupName')}</Label>
            <Input 
              id="startupName" 
              placeholder={t('accel.startupName.placeholder')} 
              value={formData.startupName}
              onChange={handleInputChange}
              required 
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="domain">{t('accel.domain')}</Label>
            <Select 
              id="domain" 
              required 
              value={formData.domain}
              onChange={handleInputChange}
            >
              <option value="" disabled>{t('accel.domain.select')}</option>
              <option value="renewables">{t('accel.domain.renewables')}</option>
              <option value="medical">{t('accel.domain.medical')}</option>
              <option value="fintech">{t('accel.domain.fintech')}</option>
              <option value="deeptech">{t('accel.domain.deeptech')}</option>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pitchDeck">{t('accel.pitchDeck')}</Label>
            <div className="mt-2 flex justify-center rounded-lg border border-dashed border-slate-300 dark:border-zinc-700 px-6 py-8 hover:bg-slate-50 dark:hover:bg-zinc-900/50 transition-colors cursor-pointer">
              <div className="text-center">
                <UploadCloud className="mx-auto h-12 w-12 text-slate-400" aria-hidden="true" />
                <div className="mt-4 flex text-sm leading-6 text-slate-600 dark:text-slate-400 justify-center">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer rounded-md font-semibold text-kkm-blue-light focus-within:outline-none focus-within:ring-2 focus-within:ring-kkm-blue-light focus-within:ring-offset-2 hover:text-kkm-blue-dark"
                  >
                    <span>Upload a file</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf" required />
                  </label>
                  <p className="ps-1">or drag and drop</p>
                </div>
                <p className="text-xs leading-5 text-slate-500 dark:text-slate-500 mt-2">
                  {t('accel.pitchDeck.desc')}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="financials">{t('accel.financials')}</Label>
            <Textarea 
              id="financials" 
              placeholder={t('accel.financials.placeholder')}
              className="font-mono text-xs"
              rows={4}
              value={formData.financialMetrics}
              onChange={handleInputChange}
              required
            />
          </div>

        </CardContent>
        <CardFooter className="bg-slate-50 dark:bg-zinc-900/50 border-t border-slate-200 dark:border-zinc-800 py-4 rounded-b-xl">
          <Button 
            type="submit" 
            variant="primary" 
            className="w-full"
            isLoading={isSubmitting}
          >
            {isSubmitting ? t('accel.submitting') : t('accel.submit')}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
