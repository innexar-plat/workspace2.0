const { validateReceiveMessageDto } = require('../dtos/receive-message.dto');

function createConversationsController(conversationsService) {
  return {
    receiveWebhook(req, res) {
      const validation = validateReceiveMessageDto(req.body);

      if (!validation.valid) {
        return res.status(400).json({
          statusCode: 400,
          error: 'Bad Request',
          message: 'Validation failed',
          details: validation.errors.map((msg) => ({ field: 'payload', message: msg })),
        });
      }

      const result = conversationsService.handleIncomingMessage(req.body);

      return res.status(201).json({
        data: {
          message: 'message accepted',
          conversationId: result.conversation.id,
          crmSyncEventId: result.crmEvent.externalEventId,
        },
      });
    },
  };
}

module.exports = { createConversationsController };
