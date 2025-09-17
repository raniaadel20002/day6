const orders = {};

module.exports = {
  get: (id) => orders[id],
  setStatus: (id, status) => {
    if (orders[id]) orders[id].status = status;
  },
  create: (order) => { orders[order.id] = order; },
  list: () => orders
};
