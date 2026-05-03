const express = require('express');
const { Shop } = require('../models');
const router = express.Router();

// 获取所有商家
router.get('/', async (req, res) => {
  try {
    const { status, type } = req.query;
    let query = {};
    
    if (status) query.status = status;
    if (type) query.type = type;
    
    const shops = await Shop.find(query);
    res.json({ shops });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 获取单个商家
router.get('/:id', async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ message: '商家不存在' });
    }
    res.json({ shop });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 申请入驻
router.post('/', async (req, res) => {
  try {
    const shop = await Shop.create({
      ...req.body,
      status: 'pending'
    });
    res.status(201).json({ message: '申请提交成功', shop });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 更新商家信息
router.put('/:id', async (req, res) => {
  try {
    const shop = await Shop.findByIdAndUpdate(req.params.id, req.body);
    if (!shop) {
      return res.status(404).json({ message: '商家不存在' });
    }
    res.json({ message: '更新成功', shop });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 审核商家（管理员）
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, reviewNote } = req.body;
    const shop = await Shop.findByIdAndUpdate(req.params.id, { 
      status, 
      reviewNote 
    });
    if (!shop) {
      return res.status(404).json({ message: '商家不存在' });
    }
    res.json({ message: '审核完成' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 删除商家
router.delete('/:id', async (req, res) => {
  try {
    const shop = await Shop.findByIdAndDelete(req.params.id);
    if (!shop) {
      return res.status(404).json({ message: '商家不存在' });
    }
    res.json({ message: '删除成功' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
