function createConversationEntity(input) {
  return {
    id: input.id,
    tenantId: input.tenantId,
    contactPhone: input.contactPhone,
    contactName: input.contactName || null,
    contactEmail: input.contactEmail || null,
    role: 'user',
    content: input.content,
    createdAt: input.createdAt,
  };
}

module.exports = { createConversationEntity };
