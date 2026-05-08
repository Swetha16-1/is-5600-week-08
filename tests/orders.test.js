const { create, get, list, edit } = require('../orders');
const orderData = require('../data/order1.json');
const productTestHelper = require('../test-utils/productTestHelper');

describe('Orders Module', () => {

  let createdOrder;

  beforeAll(async () => {

    // cleanup old data first
    await productTestHelper.cleanupTestData();

    // then load fresh data
    await productTestHelper.setupTestData();

    // create test orders
    await productTestHelper.createTestOrders(5);

  });

  afterAll(async () => {

    await productTestHelper.cleanupTestData();

  });

  describe('list', () => {

    it('should list orders', async () => {

      const orders = await list();

      expect(orders.length).toBeGreaterThan(4);

    });

  });

  describe('create', () => {

    it('should create an order', async () => {

      createdOrder = await create(orderData);

      expect(createdOrder).toBeDefined();
      expect(createdOrder.buyerEmail).toBe(orderData.buyerEmail);

    });

  });

  describe('get', () => {

    it('should get an order by id', async () => {

      const order = await get(createdOrder._id);

      expect(order).toBeDefined();
      expect(order._id.toString()).toBe(createdOrder._id.toString());

    });

  });

  describe('edit', () => {

    it('should edit an order', async () => {

      const change = {
        buyerEmail: 'updated@test.com'
      };

      const editedOrder = await edit(createdOrder._id, change);

      expect(editedOrder).toBeDefined();
      expect(editedOrder.buyerEmail).toBe('updated@test.com');

    });

  });

});
