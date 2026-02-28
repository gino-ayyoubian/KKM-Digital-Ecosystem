import { v4 as uuidv4 } from 'uuid';
import { EventType, EntityType, SystemEvent, db } from './dataFoundation';

export type TranslationStatus = 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';

export interface TranslationTask {
  id: string;
  sourceKey: string;
  sourceText: string;
  targetLanguage: string;
  aiSuggestedText: string;
  status: TranslationStatus;
  createdAt: string;
}

class TranslationService {
  private tasks: TranslationTask[] = [];

  constructor() {
    // Seed with some mock data for the dashboard
    this.seedMockTasks();
  }

  private seedMockTasks() {
    this.tasks = [
      {
        id: uuidv4(),
        sourceKey: 'accel.domain.new_tech',
        sourceText: 'Quantum Computing',
        targetLanguage: 'fa',
        aiSuggestedText: 'محاسبات کوانتومی',
        status: 'PENDING_REVIEW',
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      },
      {
        id: uuidv4(),
        sourceKey: 'accel.domain.new_tech',
        sourceText: 'Quantum Computing',
        targetLanguage: 'ar',
        aiSuggestedText: 'الحوسبة الكمومية',
        status: 'PENDING_REVIEW',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: uuidv4(),
        sourceKey: 'hero.new_announcement',
        sourceText: 'KKM announces new $50M fund.',
        targetLanguage: 'ru',
        aiSuggestedText: 'KKM объявляет о новом фонде в 50 миллионов долларов.',
        status: 'PENDING_REVIEW',
        createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
      }
    ];
  }

  public getPendingTasks(): TranslationTask[] {
    return this.tasks.filter(t => t.status === 'PENDING_REVIEW');
  }

  public async approveTranslation(taskId: string, finalString: string, reviewerId: string): Promise<void> {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 600));

    const taskIndex = this.tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) throw new Error('Task not found');

    const task = this.tasks[taskIndex];
    
    // Update local state
    this.tasks[taskIndex] = {
      ...task,
      status: 'APPROVED',
      aiSuggestedText: finalString // Store the final approved version
    };

    // Log to Event Ledger
    db.logEvent(
      'Project', // Using Project as a generic entity for now, could be 'TranslationTask'
      taskId,
      'COMMITTEE_REVIEW_STARTED', // Reusing an event type for demonstration
      reviewerId,
      {
        action: 'TRANSLATION_APPROVED',
        sourceKey: task.sourceKey,
        targetLanguage: task.targetLanguage,
        finalString: finalString
      }
    );

    // In a real system, this would trigger a rebuild of the translation dictionary
    console.log(`[TRANSLATION] Approved ${task.sourceKey} for ${task.targetLanguage}: ${finalString}`);
  }

  public async rejectTranslation(taskId: string, reason: string, reviewerId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 600));

    const taskIndex = this.tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) throw new Error('Task not found');

    const task = this.tasks[taskIndex];
    
    this.tasks[taskIndex] = {
      ...task,
      status: 'REJECTED'
    };

    db.logEvent(
      'Project',
      taskId,
      'COMMITTEE_REVIEW_STARTED',
      reviewerId,
      {
        action: 'TRANSLATION_REJECTED',
        sourceKey: task.sourceKey,
        targetLanguage: task.targetLanguage,
        reason: reason
      }
    );
  }
}

export const translationService = new TranslationService();
