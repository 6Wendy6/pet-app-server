const express = require('express');
const { FindPet } = require('../models');
const router = express.Router();

// 获取所有寻宠/寻主信息
router.get('/', async (req, res) => {
  try {
    const { type, status } = req.query;
    let query = {};
    
    if (type) query.type = type;
    if (status) query.status = status;
    
    const findPets = await FindPet.find(query);
    res.json({ findPets });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 获取单个信息
router.get('/:id', async (req, res) => {
  try {
    const findPet = await FindPet.findById(req.params.id);
    if (!findPet) {
      return res.status(404).json({ message: '信息不存在' });
    }
    res.json({ findPet });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 发布寻宠/寻主信息
router.post('/', async (req, res) => {
  try {
    const findPet = await FindPet.create(req.body);
    res.status(201).json({ message: '发布成功', findPet });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 更新信息
router.put('/:id', async (req, res) => {
  try {
    const findPet = await FindPet.findByIdAndUpdate(req.params.id, req.body);
    if (!findPet) {
      return res.status(404).json({ message: '信息不存在' });
    }
    res.json({ message: '更新成功', findPet });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 删除信息
router.delete('/:id', async (req, res) => {
  try {
    const findPet = await FindPet.findByIdAndDelete(req.params.id);
    if (!findPet) {
      return res.status(404).json({ message: '信息不存在' });
    }
    res.json({ message: '删除成功' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 审核信息（管理员）
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, reviewNote } = req.body;
    const findPet = await FindPet.findByIdAndUpdate(req.params.id, { 
      status, 
      reviewNote 
    });
    if (!findPet) {
      return res.status(404).json({ message: '信息不存在' });
    }
    res.json({ message: '审核完成' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
