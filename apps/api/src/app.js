const express = require('express');

const { InMemoryConversationRepository } = require('../../../modules/conversations/repositories/in-memory-conversation.repository');
const { InMemoryCrmSyncEventRepository } = require('../../../modules/crm/repositories/in-memory-crm-sync-event.repository');
const { CrmSyncService } = require('../../../modules/crm/services/crm-sync.service');
const { ConversationsService } = require('../../../modules/conversations/services/conversations.service');
const { createConversationsController } = require('../../../modules/conversations/controllers/conversations.controller');

function createApp() {
  const app = express();
  app.use(express.json());

  const conversationRepository = new InMemoryConversationRepository();
  const crmSyncEventRepository = new InMemoryCrmSyncEventRepository();
  const crmSyncService = new CrmSyncService(crmSyncEventRepository);
  const conversationsService = new ConversationsService(conversationRepository, crmSyncService);
  const conversationsController = createConversationsController(conversationsService);

  app.get('/health', (_req, res) => {
    return res.status(200).json({ data: { status: 'ok', service: 'workspace-ia-api' } });
  });

  app.post('/api/v1/conversations/webhook', (req, res) => {
    return conversationsController.receiveWebhook(req, res);
  });

  app.locals.repositories = {
    conversationRepository,
    crmSyncEventRepository,
  };

  return app;
}

module.exports = { createApp };
