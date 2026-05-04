const redisClient = require('../config/redis');
const Order = require('../models/Order');
const axios = require('axios');

const INVENTORY_URL = process.env.INVENTORY_SERVICE_URL || 'http://localhost:8084';

/**
 * Lấy giỏ hàng từ Redis theo userId
 */
const getCartFromRedis = async (userId) => {
  const raw = await redisClient.get(`cart:${userId}`);
  if (!raw) return null;
  return JSON.parse(raw);
};

/**
 * Gọi Inventory PU4 để giảm stock từng sản phẩm
 */
const reduceStock = async (items) => {
  for (const item of items) {
    await axios.post(`${INVENTORY_URL}/inventory/reduce`, {
      productId: item.productId,
      quantity: item.quantity,
    });
  }
};

/**
 * Xoá giỏ hàng sau khi checkout thành công
 */
const clearCart = async (userId) => {
  await redisClient.del(`cart:${userId}`);
};

/**
 * Tính tổng tiền
 */
const calcTotal = (items) => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

/**
 * Luồng Checkout chính
 */
const checkout = async (userId) => {
  // 1. Lấy cart từ Redis
  const cart = await getCartFromRedis(userId);
  if (!cart || cart.length === 0) {
    throw new Error('Giỏ hàng trống hoặc không tồn tại');
  }

  // 2. Gọi Inventory PU4 để giảm stock
  await reduceStock(cart);

  // 3. Tính tổng tiền & tạo Order lưu vào MongoDB
  const totalPrice = calcTotal(cart);
  const order = new Order({
    userId,
    items: cart,
    totalPrice,
    status: 'confirmed',
  });
  await order.save();

  // 4. Xoá cart khỏi Redis
  await clearCart(userId);

  return order;
};

/**
 * Lấy lịch sử đơn hàng của user
 */
const getOrdersByUser = async (userId) => {
  return await Order.find({ userId }).sort({ createdAt: -1 });
};

module.exports = { checkout, getOrdersByUser };