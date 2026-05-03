const mongoose = require('mongoose');

const shopSchema = new mongoose.Schema({
  // 所属用户
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // 店铺名称
  name: {
    type: String,
    required: true
  },
  // 店铺类型
  type: {
    type: String,
    enum: ['beauty', 'medical', 'foster', 'training', 'other'],
    required: true
  },
  // 是否医疗机构
  isMedical: {
    type: Boolean,
    default: false
  },
  // 店铺信息
  description: String,
  cover: String,
  images: [String],
  // 联系方式
  phone: String,
  email: String,
  // 地址
  address: {
    province: String,
    city: String,
    district: String,
    detail: String,
    longitude: Number,
    latitude: Number
  },
  // 营业时间
  businessHours: {
    open: String,
    close: String
  },
  // 评分
  rating: {
    type: Number,
    default: 5.0
  },
  ratingCount: {
    type: Number,
    default: 0
  },
  // 状态
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'closed'],
    default: 'pending'
  },
  // 资质证书
  licenses: [{
    name: String,
    image: String
  }],
  // 审核备注
  reviewNote: String,
  // 医生团队（医疗机构）
  doctors: [{
    name: String,
    avatar: String,
    title: String,
    specialty: String,
    experience: String
  }],
  // 服务项目
  services: [{
    name: String,
    price: Number,
    duration: String,
    description: String
  }],
  // 统计
  stats: {
    orderCount: { type: Number, default: 0 },
    appointmentCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Shop', shopSchema);
