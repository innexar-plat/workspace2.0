const request = require('supertest');
const { createApp } = require('../../src/app');

describe('Conversations webhook integration', () => {
  it('accepts valid payload and stores conversation and crm event', async () => {
    const app = createApp();

    const response = await request(app)
      .post('/api/v1/conversations/webhook')
      .send({
        tenantId: 'tenant-1',
        contact: {
          phone: '+5511988887777',
          name: 'Joao',
          email: 'joao@example.com',
        },
        message: {
          id: 'msg-100',
          text: 'preciso de atendimento',
        },
      });

    expect(response.status).toBe(201);
    expect(response.body.data.conversationId).toBe('msg-100');
    expect(response.body.data.crmSyncEventId).toBe('msg-100');

    const conversations = app.locals.repositories.conversationRepository.findAll();
    const crmEvents = app.locals.repositories.crmSyncEventRepository.findAll();

    expect(conversations).toHaveLength(1);
    expect(crmEvents).toHaveLength(1);
  });

  it('rejects invalid payload with standard validation response', async () => {
    const app = createApp();

    const response = await request(app)
      .post('/api/v1/conversations/webhook')
      .send({ tenantId: 1 });

    expect(response.status).toBe(400);
    expect(response.body.statusCode).toBe(400);
    expect(response.body.message).toBe('Validation failed');
    expect(Array.isArray(response.body.details)).toBe(true);
  });
});
