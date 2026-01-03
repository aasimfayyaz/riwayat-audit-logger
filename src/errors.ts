export class AuditValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuditValidationError";
    Object.setPrototypeOf(this, AuditValidationError.prototype);
  }
}
