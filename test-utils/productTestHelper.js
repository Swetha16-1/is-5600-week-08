const products = require('../products')
const orders = require('../orders')
const productData = require('../data/product1.json')

let createdProducts = []
let createdOrders = []

async function setupTestData() {

  console.log('Loading test products...')

  for (let i = 0; i < 5; i++) {

    const createdProduct = await products.create({
      ...productData,
      _id: undefined
    })

    createdProducts.push(createdProduct)
  }
}

async function createTestOrders(count = 5) {

  for (let i = 0; i < count; i++) {

    const order = await orders.create({
      buyerEmail: `test${i}@example.com`,
      products: createdProducts.map(p => p._id),
      status: 'CREATED'
    })

    createdOrders.push(order)
  }
}

async function cleanupTestData() {

  console.log('Cleaning up test products...')

  for (const product of createdProducts) {
    await products.destroy(product._id)
  }

  console.log('Cleaning up test orders...')

  for (const order of createdOrders) {
    await orders.destroy(order._id)
  }

  createdProducts = []
  createdOrders = []

  console.log('Test products and orders cleaned up successfully')
}

module.exports = {
  setupTestData,
  createTestOrders,
  cleanupTestData
}
