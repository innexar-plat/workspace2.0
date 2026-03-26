class SuiteCrmClient {
  upsertLead(payload) {
    return {
      status: 'queued',
      provider: 'suitecrm',
      payload,
    };
  }
}

module.exports = { SuiteCrmClient };
