const request = require('supertest');
const { createApp } = require('../../src/app');

describe('E2E webhook to CRM event flow', () => {
  it('completes webhook ingestion and crm event creation end-to-end', async () => {
    const app = createApp();

    const payload = {
      tenantId: 'tenant-e2e',
      contact: {
        phone: '+5511966665555',
        name: 'Carlos',
        email: 'carlos@example.com',
      },
      message: {
        id: 'msg-e2e-1',
        text: 'gostaria de um orçamento',
      },
    };

    const response = await request(app).post('/api/v1/conversations/webhook').send(payload);

    expect(response.status).toBe(201);

    const [conversation] = app.locals.repositories.conversationRepository.findAll();
    const [crmEvent] = app.locals.repositories.crmSyncEventRepository.findAll();

    expect(conversation.id).toBe(payload.message.id);
    expect(conversation.content).toBe(payload.message.text);
    expect(crmEvent.externalEventId).toBe(payload.message.id);
    expect(crmEvent.payload.phone).toBe(payload.contact.phone);
    expect(crmEvent.payload.source).toBe('whatsapp_non_official');
  });
});
