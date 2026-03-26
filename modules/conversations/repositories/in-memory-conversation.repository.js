class InMemoryConversationRepository {
  constructor() {
    this.items = [];
  }

  save(conversation) {
    this.items.push(conversation);
    return conversation;
  }

  findAll() {
    return [...this.items];
  }
}

module.exports = { InMemoryConversationRepository };
