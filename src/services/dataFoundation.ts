import { v4 as uuidv4 } from 'uuid';

// --- Types & Interfaces ---

export type EventType = 
  | 'APPLICATION_SUBMITTED' 
  | 'DEAL_ROOM_PROVISIONED' 
  | 'COMMITTEE_REVIEW_STARTED'
  | 'DOCUMENT_UPLOADED';

export type EntityType = 'AcceleratorApplication' | 'Project' | 'User';

export interface SystemEvent {
  event_id: string;
  entity_type: EntityType;
  entity_id: string;
  event_type: EventType;
  actor_id: string; // User ID or 'SYSTEM'
  payload: Record<string, any>;
  occurred_at: string; // ISO 8601
}

export interface AcceleratorApplication {
  id: string;
  startupName: string;
  domain: string;
  financialMetrics: any;
  status: 'PENDING_COMMITTEE_REVIEW' | 'IN_REVIEW' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

// --- In-Memory Store (Mock Database) ---

class DataFoundation {
  private events: SystemEvent[] = [];
  private applications: AcceleratorApplication[] = [];

  // 1. Write to Event Ledger (Append Only)
  public logEvent(
    entityType: EntityType,
    entityId: string,
    eventType: EventType,
    actorId: string,
    payload: Record<string, any>
  ): SystemEvent {
    const event: SystemEvent = {
      event_id: uuidv4(),
      entity_type: entityType,
      entity_id: entityId,
      event_type: eventType,
      actor_id: actorId,
      payload,
      occurred_at: new Date().toISOString(),
    };
    
    this.events.push(event);
    
    // In a real system, this would be published to a message broker (e.g., Kafka)
    console.log(`[EVENT LEDGER] ${eventType} on ${entityType} (${entityId})`);
    
    return event;
  }

  // 2. Business Logic: Submit Application
  public async submitApplication(data: {
    startupName: string;
    domain: string;
    financialMetrics: string;
  }): Promise<{ applicationId: string; dealRoomUrl: string; status: string }> {
    
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 800));

    const applicationId = uuidv4();
    let parsedMetrics = {};
    
    try {
      parsedMetrics = JSON.parse(data.financialMetrics);
    } catch (e) {
      console.warn("Failed to parse financial metrics JSON. Storing as raw string.");
      parsedMetrics = { raw: data.financialMetrics };
    }

    const application: AcceleratorApplication = {
      id: applicationId,
      startupName: data.startupName,
      domain: data.domain,
      financialMetrics: parsedMetrics,
      status: 'PENDING_COMMITTEE_REVIEW',
      createdAt: new Date().toISOString(),
    };

    // Save to "Database"
    this.applications.push(application);

    // Log to Event Ledger (Crucial for AI/Digital Twin)
    this.logEvent(
      'AcceleratorApplication',
      applicationId,
      'APPLICATION_SUBMITTED',
      'SYSTEM_GUEST', // Unauthenticated user submission
      {
        startupName: data.startupName,
        domain: data.domain,
        metricsProvided: Object.keys(parsedMetrics).length > 0
      }
    );

    // Simulate downstream workflow trigger
    this.logEvent(
      'AcceleratorApplication',
      applicationId,
      'DEAL_ROOM_PROVISIONED',
      'SYSTEM_AUTOMATION',
      {
        dealRoomId: `dr_${applicationId.substring(0,8)}`,
        accessLevel: 'RESTRICTED'
      }
    );

    return {
      applicationId,
      dealRoomUrl: `https://portal.kkm-intl.org/deal-rooms/dr_${applicationId.substring(0,8)}`,
      status: application.status
    };
  }

  // 3. Query: Get Event History (For AI Training / Audit)
  public getEventHistory(entityId?: string): SystemEvent[] {
    if (entityId) {
      return this.events.filter(e => e.entity_id === entityId);
    }
    return [...this.events].reverse(); // Newest first
  }
}

// Export a singleton instance for the mock
export const db = new DataFoundation();
