const express = require('express');
const { Adoption } = require('../models');
const router = express.Router();

// 获取所有领养信息
router.get('/', async (req, res) => {
  try {
    const { status, petType } = req.query;
    let query = {};
    
    if (status) query.status = status;
    if (petType) query.petType = petType;
    
    const adoptions = await Adoption.find(query);
    res.json({ adoptions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 获取单个领养信息
router.get('/:id', async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.id);
    if (!adoption) {
      return res.status(404).json({ message: '领养信息不存在' });
    }
    res.json({ adoption });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 发布领养信息
router.post('/', async (req, res) => {
  try {
    const adoption = await Adoption.create(req.body);
    res.status(201).json({ message: '发布成功', adoption });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 更新领养信息
router.put('/:id', async (req, res) => {
  try {
    const adoption = await Adoption.findByIdAndUpdate(req.params.id, req.body);
    if (!adoption) {
      return res.status(404).json({ message: '领养信息不存在' });
    }
    res.json({ message: '更新成功', adoption });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 删除领养信息
router.delete('/:id', async (req, res) => {
  try {
    const adoption = await Adoption.findByIdAndDelete(req.params.id);
    if (!adoption) {
      return res.status(404).json({ message: '领养信息不存在' });
    }
    res.json({ message: '删除成功' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 申请领养
router.post('/:id/apply', async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.id);
    if (!adoption) {
      return res.status(404).json({ message: '领养信息不存在' });
    }
    
    const application = {
      _id: Date.now().toString(),
      ...req.body,
      status: 'pending',
      createTime: new Date()
    };
    
    adoption.applications = adoption.applications || [];
    adoption.applications.push(application);
    
    res.status(201).json({ message: '申请提交成功', application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 审核领养信息（管理员）
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, reviewNote } = req.body;
    const adoption = await Adoption.findByIdAndUpdate(req.params.id, { 
      status, 
      reviewNote 
    });
    if (!adoption) {
      return res.status(404).json({ message: '领养信息不存在' });
    }
    res.json({ message: '审核完成' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
