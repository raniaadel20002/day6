const store = require('./store');
require('./listeners');
const eventBus = require('./eventBus');

store.create({ id: 1, status: 'created' });
store.create({ id: 2, status: 'created' });

eventBus.emit('order:created', { id: 1 });
eventBus.emit('order:paid', 1);
eventBus.emit('order:packed', 1);
eventBus.emit('order:shipped', 1);
eventBus.emit('order:canceled', 1);
eventBus.emit('order:paid', 999);