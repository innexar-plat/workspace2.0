const { createConversationEntity } = require('../entities/conversation.entity');

class ConversationsService {
  constructor(conversationRepository, crmSyncService) {
    this.conversationRepository = conversationRepository;
    this.crmSyncService = crmSyncService;
  }

  handleIncomingMessage(input) {
    const createdAt = new Date().toISOString();

    const conversation = createConversationEntity({
      id: input.message.id,
      tenantId: input.tenantId,
      contactPhone: input.contact.phone,
      contactName: input.contact.name,
      contactEmail: input.contact.email,
      content: input.message.text,
      createdAt,
    });

    const savedConversation = this.conversationRepository.save(conversation);

    const crmEvent = this.crmSyncService.createLeadSyncEvent({
      messageId: input.message.id,
      tenantId: input.tenantId,
      phone: input.contact.phone,
      name: input.contact.name,
      email: input.contact.email,
      summary: input.message.text,
    });

    return {
      conversation: savedConversation,
      crmEvent,
    };
  }
}

module.exports = { ConversationsService };
