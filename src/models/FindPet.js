const mongoose = require('mongoose');

const findPetSchema = new mongoose.Schema({
  // 发布用户
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // 类型：find-寻宠, found-寻主
  type: {
    type: String,
    enum: ['find', 'found'],
    required: true
  },
  // 宠物信息
  petName: {
    type: String,
    required: true
  },
  petType: {
    type: String,
    required: true
  },
  breed: String,
  gender: String,
  age: String,
  color: String,
  // 丢失/发现信息
  location: {
    province: String,
    city: String,
    district: String,
    detail: String
  },
  lostTime: Date,
  // 描述
  description: String,
  // 图片
  images: [String],
  // 联系人信息
  contact: {
    name: String,
    phone: String,
    wechat: String
  },
  // 悬赏金额
  reward: {
    type: Number,
    default: 0
  },
  // 状态
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'resolved', 'closed'],
    default: 'pending'
  },
  // 审核备注
  reviewNote: String,
  // 浏览量
  viewCount: {
    type: Number,
    default: 0
  },
  // 线索/回复
  clues: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    content: String,
    images: [String],
    contact: String,
    createTime: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('FindPet', findPetSchema);
