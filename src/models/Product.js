const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // 商品名称
  name: {
    type: String,
    required: true
  },
  // 商品分类
  category: {
    type: String,
    required: true
  },
  // 价格
  price: {
    type: Number,
    required: true
  },
  // 原价
  originalPrice: Number,
  // 库存
  stock: {
    type: Number,
    default: 0
  },
  // 图片
  images: [String],
  // 描述
  description: String,
  // 规格
  specs: [{
    name: String,
    value: String
  }],
  // 状态
  status: {
    type: String,
    enum: ['on_sale', 'off_sale', 'out_of_stock'],
    default: 'on_sale'
  },
  // 销量
  salesCount: {
    type: Number,
    default: 0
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
  // 所属商家（如果是商家商品）
  shop: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shop'
  },
  // 是否平台商品
  isPlatform: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
