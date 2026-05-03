const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  // 发布用户
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // 宠物信息
  petName: {
    type: String,
    required: true
  },
  petType: {
    type: String,
    enum: ['cat', 'dog', 'other'],
    required: true
  },
  breed: String,
  age: String,
  gender: String,
  weight: String,
  sterilized: String,
  vaccinated: String,
  dewormed: String,
  // 描述
  description: String,
  // 图片
  images: [String],
  // 位置
  location: {
    province: String,
    city: String,
    district: String,
    detail: String
  },
  // 领养要求
  requirements: [String],
  // 状态
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'adopted', 'closed'],
    default: 'pending'
  },
  // 审核备注
  reviewNote: String,
  // 浏览量
  viewCount: {
    type: Number,
    default: 0
  },
  // 申请记录
  applications: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    name: String,
    phone: String,
    living: String,
    experience: String,
    family: String,
    reason: String,
    plan: String,
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    },
    createTime: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Adoption', adoptionSchema);
