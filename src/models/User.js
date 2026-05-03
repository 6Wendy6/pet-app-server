const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  phone: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  nickname: {
    type: String,
    default: ''
  },
  avatar: {
    type: String,
    default: ''
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'merchant'],
    default: 'user'
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'banned'],
    default: 'active'
  },
  // 用户资料
  profile: {
    gender: String,
    birthday: Date,
    address: String
  },
  // 我的宠物
  pets: [{
    name: String,
    type: String,
    breed: String,
    age: String,
    gender: String,
    avatar: String
  }],
  // 商家信息（如果是商家）
  shop: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shop'
  },
  // 统计
  stats: {
    postCount: { type: Number, default: 0 },
    adoptionCount: { type: Number, default: 0 },
    orderCount: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// 密码加密
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// 密码验证
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
