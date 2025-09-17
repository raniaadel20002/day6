const eventBus = require('./eventBus');
const store = require('./store');

eventBus.on('order:created', (order) => {
  console.log(`[EVT] order:created # for (${order.id})`);
});

eventBus.on('order:paid', (id) => {
  const order = store.get(id);
  if (!order) return eventBus.emit('error', 'Order not found');
  if (order.status === 'shipped' || order.status === 'canceled') return eventBus.emit('error', 'Invalid transition to paid');

  store.setStatus(id, 'paid');
  console.log(`[EVT] order:paid # for (${id})`);
  eventBus.emit('order:statusChanged', { id, status: 'paid' });
});

eventBus.on('order:packed', (id) => {
  const order = store.get(id);
  if (!order) return eventBus.emit('error', 'Order not found');
  if (order.status !== 'paid') return eventBus.emit('error', 'Pack requires status=paid');

  store.setStatus(id, 'packed');
  console.log(`[EVT] order:packed # for (${id})`);
  eventBus.emit('order:statusChanged', { id, status: 'packed' });
});

eventBus.on('order:shipped', (id) => {
  const order = store.get(id);
  if (!order) return eventBus.emit('error', 'Order not found');
  if (order.status !== 'packed') return eventBus.emit('error', 'Ship requires status=packed');

  store.setStatus(id, 'shipped');
  console.log(`[EVT] order:shipped # for (${id})`);
  eventBus.emit('order:statusChanged', { id, status: 'shipped' });
});

eventBus.on('order:canceled', (id) => {
  const order = store.get(id);
  if (!order) return eventBus.emit('error', 'Order not found');
  if (order.status === 'shipped') return eventBus.emit('error', 'Cannot cancel shipped order');

  store.setStatus(id, 'canceled');
  console.log(`[EVT] order:canceled # for (${id})`);
  eventBus.emit('order:statusChanged', { id, status: 'canceled' });
});

eventBus.on('order:statusChanged', ({ id, status }) => {
  console.log(`[EVT] statusChanged # order ${id} → ${status}`);
});

eventBus.on('error', (msg) => {
  console.log(`[ERR] ${msg}`);
});