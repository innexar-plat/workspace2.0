function validateReceiveMessageDto(payload) {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return { valid: false, errors: ['payload must be an object'] };
  }

  if (!payload.tenantId || typeof payload.tenantId !== 'string') {
    errors.push('tenantId is required and must be a string');
  }

  if (!payload.contact || typeof payload.contact !== 'object') {
    errors.push('contact is required and must be an object');
  } else {
    if (!payload.contact.phone || typeof payload.contact.phone !== 'string') {
      errors.push('contact.phone is required and must be a string');
    }
  }

  if (!payload.message || typeof payload.message !== 'object') {
    errors.push('message is required and must be an object');
  } else {
    if (!payload.message.id || typeof payload.message.id !== 'string') {
      errors.push('message.id is required and must be a string');
    }
    if (!payload.message.text || typeof payload.message.text !== 'string') {
      errors.push('message.text is required and must be a string');
    }
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { validateReceiveMessageDto };
