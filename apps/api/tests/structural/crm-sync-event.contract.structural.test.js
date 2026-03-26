const fs = require('fs');
const path = require('path');

const { CrmSyncService } = require('../../../../modules/crm/services/crm-sync.service');

describe('CRM sync event structural contract', () => {
  it('creates event that matches required contract fields', () => {
    const contractPath = path.resolve(__dirname, '../../../../contracts/events/crm-sync-event.contract.json');
    const contract = JSON.parse(fs.readFileSync(contractPath, 'utf8'));

    const repository = {
      save: jest.fn((item) => item),
    };
    const service = new CrmSyncService(repository);

    const event = service.createLeadSyncEvent({
      messageId: 'msg-999',
      tenantId: 'tenant-xyz',
      phone: '+5511977776666',
      name: 'Ana',
      email: 'ana@example.com',
      summary: 'olá',
    });

    for (const key of contract.required) {
      expect(event).toHaveProperty(key);
    }

    expect(typeof event.timestamp).toBe('string');
    expect(Number.isNaN(Date.parse(event.timestamp))).toBe(false);
    expect(typeof event.payload).toBe('object');
  });
});
