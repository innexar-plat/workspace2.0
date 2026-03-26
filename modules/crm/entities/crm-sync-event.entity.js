function createCrmSyncEventEntity(input) {
  return {
    externalEventId: input.externalEventId,
    eventType: input.eventType,
    tenantId: input.tenantId,
    timestamp: input.timestamp,
    payload: input.payload,
  };
}

module.exports = { createCrmSyncEventEntity };
