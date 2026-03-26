const { createCrmSyncEventEntity } = require('../entities/crm-sync-event.entity');

class CrmSyncService {
  constructor(crmSyncEventRepository) {
    this.crmSyncEventRepository = crmSyncEventRepository;
  }

  createLeadSyncEvent(input) {
    const event = createCrmSyncEventEntity({
      externalEventId: input.messageId,
      eventType: 'lead.created',
      tenantId: input.tenantId,
      timestamp: new Date().toISOString(),
      payload: {
        phone: input.phone,
        name: input.name || null,
        email: input.email || null,
        source: 'whatsapp_non_official',
        summary: input.summary,
      },
    });

    return this.crmSyncEventRepository.save(event);
  }
}

module.exports = { CrmSyncService };
