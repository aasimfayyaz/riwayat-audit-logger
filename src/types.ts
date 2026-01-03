export type InitiatorType = "customer" | "admin" | "chef" | "owner" | "driver" | "system";

export type Source = "api" | "admin_portal" | "cron" | "system";

export type Environment = "dev" | "stage" | "prod";

export type AuditStatus = "success" | "failure" | "denied" | "pending";

export interface AuditEvent {
  initiator_type: InitiatorType;
  initiator_id: string;

  scope_type: string;
  scope_id: string | null;

  entity_type: string;
  entity_id: string | null;

  event_type: string;
  status: AuditStatus;
  reason_code?: string;

  on_behalf_of_type?: InitiatorType;
  on_behalf_of_id?: string;

  payload?: object;
  trace_id?: string;
  source?: Source;
}

export interface AuditLoggerConfig {
  service_name: string;
  environment: Environment;
  enabled?: boolean;
}

export interface AuditResult {
  status: "ok";
  message: string;
}

export interface NormalizedAuditEvent extends AuditEvent {
  audit_id: string;
  created_at: string;
  service_name: string;
  environment: Environment;
}

export interface AuditLogger {
  log(event: AuditEvent): Promise<AuditResult>;
}
