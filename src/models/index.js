// 使用内存数据库进行开发和测试
// 后续可以无缝切换到 MongoDB

const MemoryDB = require('../utils/MemoryDB');

// 用户模型
const User = {
  create: (data) => MemoryDB.collection('users').create(data),
  find: (query) => MemoryDB.collection('users').find(query),
  findOne: (query) => MemoryDB.collection('users').findOne(query),
  findById: (id) => MemoryDB.collection('users').findById(id),
  updateOne: (query, update) => MemoryDB.collection('users').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('users').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('users').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('users').countDocuments(query)
};

// 寻宠模型
const FindPet = {
  create: (data) => MemoryDB.collection('findpets').create(data),
  find: (query) => MemoryDB.collection('findpets').find(query),
  findOne: (query) => MemoryDB.collection('findpets').findOne(query),
  findById: (id) => MemoryDB.collection('findpets').findById(id),
  updateOne: (query, update) => MemoryDB.collection('findpets').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('findpets').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('findpets').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('findpets').countDocuments(query)
};

// 领养模型
const Adoption = {
  create: (data) => MemoryDB.collection('adoptions').create(data),
  find: (query) => MemoryDB.collection('adoptions').find(query),
  findOne: (query) => MemoryDB.collection('adoptions').findOne(query),
  findById: (id) => MemoryDB.collection('adoptions').findById(id),
  updateOne: (query, update) => MemoryDB.collection('adoptions').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('adoptions').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('adoptions').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('adoptions').countDocuments(query)
};

// 商家模型
const Shop = {
  create: (data) => MemoryDB.collection('shops').create(data),
  find: (query) => MemoryDB.collection('shops').find(query),
  findOne: (query) => MemoryDB.collection('shops').findOne(query),
  findById: (id) => MemoryDB.collection('shops').findById(id),
  updateOne: (query, update) => MemoryDB.collection('shops').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('shops').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('shops').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('shops').countDocuments(query)
};

// 商品模型
const Product = {
  create: (data) => MemoryDB.collection('products').create(data),
  find: (query) => MemoryDB.collection('products').find(query),
  findOne: (query) => MemoryDB.collection('products').findOne(query),
  findById: (id) => MemoryDB.collection('products').findById(id),
  updateOne: (query, update) => MemoryDB.collection('products').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('products').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('products').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('products').countDocuments(query)
};

// 订单模型
const Order = {
  create: (data) => MemoryDB.collection('orders').create(data),
  find: (query) => MemoryDB.collection('orders').find(query),
  findOne: (query) => MemoryDB.collection('orders').findOne(query),
  findById: (id) => MemoryDB.collection('orders').findById(id),
  updateOne: (query, update) => MemoryDB.collection('orders').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('orders').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('orders').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('orders').countDocuments(query)
};

// 预约模型
const Appointment = {
  create: (data) => MemoryDB.collection('appointments').create(data),
  find: (query) => MemoryDB.collection('appointments').find(query),
  findOne: (query) => MemoryDB.collection('appointments').findOne(query),
  findById: (id) => MemoryDB.collection('appointments').findById(id),
  updateOne: (query, update) => MemoryDB.collection('appointments').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('appointments').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('appointments').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('appointments').countDocuments(query)
};

// 优惠券模型
const Coupon = {
  create: (data) => MemoryDB.collection('coupons').create(data),
  find: (query) => MemoryDB.collection('coupons').find(query),
  findOne: (query) => MemoryDB.collection('coupons').findOne(query),
  findById: (id) => MemoryDB.collection('coupons').findById(id),
  updateOne: (query, update) => MemoryDB.collection('coupons').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('coupons').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('coupons').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('coupons').countDocuments(query)
};

// 帖子模型
const Post = {
  create: (data) => MemoryDB.collection('posts').create(data),
  find: (query) => MemoryDB.collection('posts').find(query),
  findOne: (query) => MemoryDB.collection('posts').findOne(query),
  findById: (id) => MemoryDB.collection('posts').findById(id),
  updateOne: (query, update) => MemoryDB.collection('posts').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('posts').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('posts').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('posts').countDocuments(query)
};

// 视频模型
const Video = {
  create: (data) => MemoryDB.collection('videos').create(data),
  find: (query) => MemoryDB.collection('videos').find(query),
  findOne: (query) => MemoryDB.collection('videos').findOne(query),
  findById: (id) => MemoryDB.collection('videos').findById(id),
  updateOne: (query, update) => MemoryDB.collection('videos').updateOne(query, update),
  findByIdAndUpdate: (id, update) => MemoryDB.collection('videos').findByIdAndUpdate(id, update),
  deleteOne: (query) => MemoryDB.collection('videos').deleteOne(query),
  countDocuments: (query) => MemoryDB.collection('videos').countDocuments(query)
};

module.exports = {
  User,
  FindPet,
  Adoption,
  Shop,
  Product,
  Order,
  Appointment,
  Coupon,
  Post,
  Video
};
