const express = require('express');
const { Order } = require('../models');
const router = express.Router();

// 获取所有订单（管理员/商家）
router.get('/', async (req, res) => {
  try {
    const { status, userId } = req.query;
    let query = {};
    
    if (status) query.status = status;
    if (userId) query.user = userId;
    
    const orders = await Order.find(query);
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 获取单个订单
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    res.json({ order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 创建订单
router.post('/', async (req, res) => {
  try {
    const orderNo = 'OD' + Date.now().toString();
    const order = await Order.create({
      ...req.body,
      orderNo,
      status: 'pending'
    });
    res.status(201).json({ message: '订单创建成功', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 更新订单状态
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status });
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    res.json({ message: '订单状态更新成功', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 申请退款
router.post('/:id/refund', async (req, res) => {
  try {
    const { reason, amount } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    order.refund = {
      reason,
      amount,
      status: 'pending',
      applyTime: new Date()
    };
    order.status = 'refunding';
    
    res.json({ message: '退款申请提交成功' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 处理退款（管理员）
router.patch('/:id/refund', async (req, res) => {
  try {
    const { status, reviewNote } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    order.refund.status = status;
    order.refund.reviewNote = reviewNote;
    order.refund.reviewTime = new Date();
    order.status = status === 'approved' ? 'refunded' : 'completed';
    
    res.json({ message: '退款处理完成' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
