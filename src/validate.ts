import { AuditEvent } from "./types";
import { AuditValidationError } from "./errors";

const VALID_INITIATOR_TYPES = ["customer", "admin", "chef", "owner", "driver", "system"];
const VALID_STATUSES = ["success", "failure", "denied", "pending"];

export function validateAuditEvent(event: AuditEvent): void {
  if (!event) {
    throw new AuditValidationError("AuditEvent is required");
  }

  if (!event.initiator_type) {
    throw new AuditValidationError("initiator_type is required");
  }

  if (!VALID_INITIATOR_TYPES.includes(event.initiator_type)) {
    throw new AuditValidationError(
      `initiator_type must be one of: ${VALID_INITIATOR_TYPES.join(", ")}`
    );
  }

  if (!event.initiator_id) {
    throw new AuditValidationError("initiator_id is required");
  }

  if (!event.scope_type) {
    throw new AuditValidationError("scope_type is required");
  }

  if (event.scope_id === undefined) {
    throw new AuditValidationError("scope_id is required (can be null)");
  }

  if (!event.entity_type) {
    throw new AuditValidationError("entity_type is required");
  }

  if (event.entity_id === undefined) {
    throw new AuditValidationError("entity_id is required (can be null)");
  }

  if (!event.event_type) {
    throw new AuditValidationError("event_type is required");
  }

  if (!event.status) {
    throw new AuditValidationError("status is required");
  }

  if (!VALID_STATUSES.includes(event.status)) {
    throw new AuditValidationError(
      `status must be one of: ${VALID_STATUSES.join(", ")}`
    );
  }

  if (event.on_behalf_of_type && !VALID_INITIATOR_TYPES.includes(event.on_behalf_of_type)) {
    throw new AuditValidationError(
      `on_behalf_of_type must be one of: ${VALID_INITIATOR_TYPES.join(", ")}`
    );
  }

  if (event.on_behalf_of_type && !event.on_behalf_of_id) {
    throw new AuditValidationError("on_behalf_of_id is required when on_behalf_of_type is provided");
  }
}
