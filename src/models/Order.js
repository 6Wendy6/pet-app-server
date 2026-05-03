const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // 订单号
  orderNo: {
    type: String,
    unique: true,
    required: true
  },
  // 用户
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // 订单商品
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    name: String,
    image: String,
    price: Number,
    quantity: Number,
    specs: String
  }],
  // 金额
  totalPrice: {
    type: Number,
    required: true
  },
  // 优惠券
  coupon: {
    couponId: mongoose.Schema.Types.ObjectId,
    discount: Number
  },
  // 实付金额
  payAmount: {
    type: Number,
    required: true
  },
  // 收货地址
  address: {
    name: String,
    phone: String,
    province: String,
    city: String,
    district: String,
    detail: String
  },
  // 订单状态
  status: {
    type: String,
    enum: ['pending', 'paid', 'shipped', 'completed', 'cancelled', 'refunding', 'refunded'],
    default: 'pending'
  },
  // 支付信息
  payment: {
    method: String,
    payTime: Date,
    tradeNo: String
  },
  // 物流信息
  shipping: {
    company: String,
    trackingNo: String,
    shipTime: Date,
    receiveTime: Date
  },
  // 备注
  remark: String,
  // 退款信息
  refund: {
    reason: String,
    amount: Number,
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected']
    },
    applyTime: Date,
    reviewTime: Date,
    reviewNote: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
