import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { translationService, TranslationTask } from '../services/translationService';
import { Check, X, Languages, Clock } from 'lucide-react';
import { useAppContext } from '../App';
import { Skeleton } from './ui/Skeleton';

export function TranslationDashboard() {
  const [tasks, setTasks] = useState<TranslationTask[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingTask, setEditingTask] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const { showToast } = useAppContext();

  useEffect(() => {
    // Fetch initial pending tasks
    const fetchTasks = async () => {
      setIsLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      setTasks(translationService.getPendingTasks());
      setIsLoading(false);
    };
    fetchTasks();
  }, []);

  const handleApprove = async (task: TranslationTask) => {
    setActionLoading(task.id);
    const finalString = editingTask === task.id ? editValue : task.aiSuggestedText;
    
    try {
      await translationService.approveTranslation(task.id, finalString, 'ADMIN_USER_1');
      setTasks(prev => prev.filter(t => t.id !== task.id));
      setEditingTask(null);
      showToast({ message: 'Translation approved and logged to Event Ledger.', type: 'success' });
    } catch (error) {
      console.error("Failed to approve:", error);
      showToast({ message: 'Failed to approve translation.', type: 'error' });
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (taskId: string) => {
    setActionLoading(taskId);
    try {
      await translationService.rejectTranslation(taskId, 'Inaccurate terminology', 'ADMIN_USER_1');
      setTasks(prev => prev.filter(t => t.id !== taskId));
      showToast({ message: 'Translation rejected.', type: 'info' });
    } catch (error) {
      console.error("Failed to reject:", error);
      showToast({ message: 'Failed to reject translation.', type: 'error' });
    } finally {
      setActionLoading(null);
    }
  };

  const startEditing = (task: TranslationTask) => {
    setEditingTask(task.id);
    setEditValue(task.aiSuggestedText);
  };

  if (isLoading) {
    return (
      <div className="space-y-4 w-full max-w-4xl mx-auto">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <Card className="w-full max-w-4xl mx-auto border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center text-slate-500">
          <Check className="w-12 h-12 mb-4 text-slate-300" />
          <p>All translations are up to date.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 w-full max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Languages className="w-5 h-5 text-kkm-blue-light" />
            Human-in-the-Loop Translation Queue
          </h3>
          <p className="text-sm text-slate-500 mt-1">Review and approve AI-generated translations before publishing.</p>
        </div>
        <div className="bg-slate-100 dark:bg-zinc-800 px-3 py-1 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {tasks.length} Pending
        </div>
      </div>

      {tasks.map((task) => (
        <Card key={task.id} className="overflow-hidden border-l-4 border-l-kkm-orange">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-zinc-800">
              
              {/* Source Column */}
              <div className="md:col-span-5 p-5 bg-slate-50/50 dark:bg-zinc-900/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Source (EN)</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-200 dark:bg-zinc-800 px-1.5 py-0.5 rounded">{task.sourceKey}</span>
                </div>
                <p className="text-sm text-slate-900 dark:text-slate-200 font-medium">{task.sourceText}</p>
              </div>

              {/* Target Column */}
              <div className="md:col-span-7 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-kkm-blue-dark dark:text-kkm-blue-light flex items-center gap-1.5">
                    Target ({task.targetLanguage.toUpperCase()})
                    <span className="bg-kkm-blue-light/10 text-kkm-blue-dark dark:text-kkm-blue-light px-1.5 py-0.5 rounded text-[10px]">AI Suggested</span>
                  </span>
                </div>
                
                {editingTask === task.id ? (
                  <div className="space-y-3">
                    <Input 
                      value={editValue} 
                      onChange={(e) => setEditValue(e.target.value)}
                      className="font-medium"
                      dir={['fa', 'ar', 'ku'].includes(task.targetLanguage) ? 'rtl' : 'ltr'}
                      autoFocus
                    />
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => setEditingTask(null)} disabled={actionLoading === task.id}>Cancel</Button>
                      <Button variant="primary" size="sm" onClick={() => handleApprove(task)} isLoading={actionLoading === task.id}>Save & Approve</Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4">
                    <p 
                      className="text-sm text-slate-900 dark:text-slate-200 font-medium flex-1 cursor-pointer hover:bg-slate-50 dark:hover:bg-zinc-800/50 p-2 -ml-2 rounded transition-colors"
                      dir={['fa', 'ar', 'ku'].includes(task.targetLanguage) ? 'rtl' : 'ltr'}
                      onClick={() => startEditing(task)}
                      title="Click to edit"
                    >
                      {task.aiSuggestedText}
                    </p>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0 text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                        onClick={() => handleReject(task.id)}
                        disabled={actionLoading === task.id}
                        title="Reject Translation"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                        onClick={() => handleApprove(task)}
                        isLoading={actionLoading === task.id}
                        title="Approve Translation"
                      >
                        {!actionLoading && <Check className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
