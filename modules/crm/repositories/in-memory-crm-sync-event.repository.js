class InMemoryCrmSyncEventRepository {
  constructor() {
    this.items = [];
  }

  save(event) {
    this.items.push(event);
    return event;
  }

  findAll() {
    return [...this.items];
  }
}

module.exports = { InMemoryCrmSyncEventRepository };
