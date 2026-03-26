const { ConversationsService } = require('../../../../modules/conversations/services/conversations.service');

describe('ConversationsService', () => {
  it('persists conversation and emits crm sync event', () => {
    const conversationRepository = {
      save: jest.fn((item) => item),
    };
    const crmSyncService = {
      createLeadSyncEvent: jest.fn((item) => ({ externalEventId: item.messageId })),
    };

    const service = new ConversationsService(conversationRepository, crmSyncService);

    const result = service.handleIncomingMessage({
      tenantId: 'tenant-1',
      contact: {
        phone: '+5511999999999',
        name: 'Maria',
        email: 'maria@example.com',
      },
      message: {
        id: 'msg-1',
        text: 'quero saber mais sobre o plano',
      },
    });

    expect(conversationRepository.save).toHaveBeenCalledTimes(1);
    expect(crmSyncService.createLeadSyncEvent).toHaveBeenCalledTimes(1);
    expect(result.conversation.id).toBe('msg-1');
    expect(result.conversation.tenantId).toBe('tenant-1');
    expect(result.crmEvent.externalEventId).toBe('msg-1');
  });
});
