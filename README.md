# @riwayat/audit-logger

A simple, lightweight audit logging library for Node.js backend services.

## Installation

```bash
npm install @riwayat/audit-logger
```

## Usage

### Initialize the Logger

```typescript
import { createAuditLogger } from "@riwayat/audit-logger";

const audit = createAuditLogger({
  serviceName: "order-service",
  environment: "prod",
  enabled: true, // optional, defaults to true
});
```

### Log an Audit Event

```typescript
const result = await audit.log({
  initiatorType: "customer",
  initiatorId: "user-123",
  entityType: "order",
  entityId: "order-456",
  eventType: "order.created",
  payload: { total: 99.99 },
  traceId: "trace-abc",
  source: "api",
});

console.log(result);
// { ok: true, message: "audit logged", eventId: "550e8400-e29b-41d4-a716-446655440000" }
```

### Example Console Output

When `audit.log()` is called, the library outputs a single-line JSON to the console:

```json
{"initiatorType":"customer","initiatorId":"user-123","entityType":"order","entityId":"order-456","eventType":"order.created","payload":{"total":99.99},"traceId":"trace-abc","source":"api","eventId":"550e8400-e29b-41d4-a716-446655440000","createdAt":"2024-01-15T10:30:00.000Z","serviceName":"order-service","environment":"prod"}
```

## API Reference

### `createAuditLogger(config)`

Creates an audit logger instance.

**Config Options:**

| Field        | Type                           | Required | Default | Description           |
|--------------|--------------------------------|----------|---------|----------------------|
| serviceName  | string                         | Yes      | -       | Name of the service  |
| environment  | "dev" \| "stage" \| "prod"     | Yes      | -       | Environment name     |
| enabled      | boolean                        | No       | true    | Enable/disable logging |

### `audit.log(event)`

Logs an audit event.

**AuditEvent Fields:**

| Field         | Type                                                      | Required | Description                |
|---------------|-----------------------------------------------------------|----------|---------------------------|
| initiatorType | "customer" \| "admin" \| "chef" \| "owner" \| "driver" \| "system" | Yes | Who initiated the action |
| initiatorId   | string                                                    | Yes      | ID of the initiator       |
| entityType    | string                                                    | Yes      | Type of entity affected   |
| entityId      | string \| null                                            | Yes      | ID of the entity (can be null) |
| eventType     | string                                                    | Yes      | Type of event             |
| payload       | object                                                    | No       | Additional event data     |
| traceId       | string                                                    | No       | Trace ID for correlation  |
| source        | "api" \| "admin_portal" \| "cron" \| "system"             | No       | Source of the event       |

**Returns:** `Promise<AuditResult>`

```typescript
interface AuditResult {
  ok: boolean;
  message: string;
  eventId?: string;
}
```

## Error Handling

The library throws `AuditValidationError` when required fields are missing:

```typescript
import { AuditValidationError } from "@riwayat/audit-logger";

try {
  await audit.log({
    initiatorType: "customer",
    initiatorId: "", // empty - will throw
    entityType: "order",
    entityId: null,
    eventType: "order.created",
  });
} catch (error) {
  if (error instanceof AuditValidationError) {
    console.error("Validation failed:", error.message);
  }
}
```

## Disabling Audit Logging

Set `enabled: false` in the config to disable logging:

```typescript
const audit = createAuditLogger({
  serviceName: "order-service",
  environment: "dev",
  enabled: false,
});

const result = await audit.log(event);
// { ok: true, message: "audit disabled" }
```

## License

MIT
