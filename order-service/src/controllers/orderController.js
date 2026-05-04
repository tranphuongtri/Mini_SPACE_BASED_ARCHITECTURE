const orderService = require('../services/orderService');

/**
 * POST /order/checkout
 * Body: { userId }
 */
const checkout = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      return res.status(400).json({ success: false, message: 'Thiếu userId' });
    }

    const order = await orderService.checkout(userId);

    return res.status(201).json({
      success: true,
      message: '✅ Đặt hàng thành công!',
      order,
    });
  } catch (err) {
    console.error('Checkout error:', err.message);
    return res.status(500).json({
      success: false,
      message: err.message || 'Lỗi hệ thống khi checkout',
    });
  }
};

/**
 * GET /order/history/:userId
 */
const getHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await orderService.getOrdersByUser(userId);
    return res.status(200).json({ success: true, orders });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { checkout, getHistory };