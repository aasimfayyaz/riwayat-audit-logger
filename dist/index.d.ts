type InitiatorType = "customer" | "admin" | "chef" | "owner" | "driver" | "system";
type Source = "api" | "admin_portal" | "cron" | "system";
type Environment = "dev" | "stage" | "prod";
type AuditStatus = "success" | "failure" | "denied" | "pending";
interface AuditEvent {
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
interface AuditLoggerConfig {
    service_name: string;
    environment: Environment;
    enabled?: boolean;
}
interface AuditResult {
    status: "ok";
    message: string;
}
interface AuditLogger {
    log(event: AuditEvent): Promise<AuditResult>;
}

declare function createAuditLogger(config: AuditLoggerConfig): AuditLogger;

declare class AuditValidationError extends Error {
    constructor(message: string);
}

export { type AuditEvent, type AuditLogger, type AuditLoggerConfig, type AuditResult, type AuditStatus, AuditValidationError, type Environment, type InitiatorType, type Source, createAuditLogger };
