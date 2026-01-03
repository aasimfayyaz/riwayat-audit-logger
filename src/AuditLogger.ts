import { v4 as uuidv4 } from "uuid";
import {
  AuditEvent,
  AuditLoggerConfig,
  AuditResult,
  AuditLogger,
  NormalizedAuditEvent,
} from "./types";
import { validateAuditEvent } from "./validate";

export function createAuditLogger(config: AuditLoggerConfig): AuditLogger {
  const { service_name, environment, enabled = true } = config;

  async function log(event: AuditEvent): Promise<AuditResult> {
    if (!enabled) {
      return { status: "ok", message: "audit disabled" };
    }

    validateAuditEvent(event);

    const audit_id = uuidv4();
    const created_at = new Date().toISOString();

    const normalizedEvent: NormalizedAuditEvent = {
      ...event,
      audit_id,
      created_at,
      service_name,
      environment,
    };

    console.log(JSON.stringify(normalizedEvent));

    return {
      status: "ok",
      message: "audit logged",
    };
  }

  return { log };
}
