// 内存数据库 - 用于开发和测试
// 模拟 MongoDB 的接口，数据存储在内存中

const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

class MemoryDB {
  constructor() {
    this.collections = new Map();
    this.initCollections();
  }

  initCollections() {
    // 初始化各个集合
    this.collections.set('users', new Map());
    this.collections.set('findpets', new Map());
    this.collections.set('adoptions', new Map());
    this.collections.set('shops', new Map());
    this.collections.set('products', new Map());
    this.collections.set('orders', new Map());
    this.collections.set('appointments', new Map());
    this.collections.set('coupons', new Map());
    this.collections.set('posts', new Map());
    this.collections.set('videos', new Map());

    // 添加默认管理员
    this.addDefaultData();
  }

  async addDefaultData() {
    // 添加默认管理员
    const adminPassword = await bcrypt.hash('admin123', 10);
    this.collections.get('users').set('admin-001', {
      _id: 'admin-001',
      phone: 'admin',
      password: adminPassword,
      nickname: '管理员',
      avatar: '',
      role: 'admin',
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    // 添加测试用户
    const userPassword = await bcrypt.hash('123456', 10);
    this.collections.get('users').set('user-001', {
      _id: 'user-001',
      phone: '13800138000',
      password: userPassword,
      nickname: '测试用户',
      avatar: '',
      role: 'user',
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    // 添加默认商品
    this.collections.get('products').set('prod-001', {
      _id: 'prod-001',
      name: '进口猫粮 5kg',
      category: 'food',
      price: 299,
      originalPrice: 399,
      stock: 100,
      images: ['uploads7/images/15854/158546904/v2_szoww9.png'],
      description: '高品质进口猫粮',
      status: 'on_sale',
      salesCount: 50,
      isPlatform: true,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    this.collections.get('products').set('prod-002', {
      _id: 'prod-002',
      name: '宠物自动饮水机',
      category: 'care',
      price: 129,
      originalPrice: 199,
      stock: 50,
      images: ['uploads7/images/15854/158547472/v2_szoxus.png'],
      description: '循环过滤饮水机',
      status: 'on_sale',
      salesCount: 30,
      isPlatform: true,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  // 获取集合
  collection(name) {
    return new Collection(this.collections.get(name) || new Map());
  }
}

// 模拟 Mongoose 的 Collection 接口
class Collection {
  constructor(data) {
    this.data = data;
  }

  // 创建文档
  async create(doc) {
    const id = uuidv4();
    const newDoc = {
      _id: id,
      ...doc,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.data.set(id, newDoc);
    return newDoc;
  }

  // 查找所有
  async find(query = {}) {
    let results = Array.from(this.data.values());
    
    // 简单查询过滤
    if (Object.keys(query).length > 0) {
      results = results.filter(doc => {
        return Object.entries(query).every(([key, value]) => {
          if (typeof value === 'object' && value.$ne) {
            return doc[key] !== value.$ne;
          }
          return doc[key] === value;
        });
      });
    }
    
    return results;
  }

  // 查找一个
  async findOne(query = {}) {
    const results = await this.find(query);
    return results[0] || null;
  }

  // 根据ID查找
  async findById(id) {
    return this.data.get(id) || null;
  }

  // 更新
  async updateOne(query, update) {
    const doc = await this.findOne(query);
    if (!doc) return { modifiedCount: 0 };
    
    if (update.$set) {
      Object.assign(doc, update.$set, { updatedAt: new Date() });
    } else {
      Object.assign(doc, update, { updatedAt: new Date() });
    }
    
    return { modifiedCount: 1 };
  }

  // 根据ID更新
  async findByIdAndUpdate(id, update) {
    const doc = this.data.get(id);
    if (!doc) return null;
    
    if (update.$set) {
      Object.assign(doc, update.$set, { updatedAt: new Date() });
    } else {
      Object.assign(doc, update, { updatedAt: new Date() });
    }
    
    return doc;
  }

  // 删除
  async deleteOne(query) {
    const doc = await this.findOne(query);
    if (!doc) return { deletedCount: 0 };
    
    this.data.delete(doc._id);
    return { deletedCount: 1 };
  }

  // 根据ID删除
  async findByIdAndDelete(id) {
    const doc = this.data.get(id);
    if (!doc) return null;
    
    this.data.delete(id);
    return doc;
  }

  // 计数
  async countDocuments(query = {}) {
    const results = await this.find(query);
    return results.length;
  }
}

// 导出单例
module.exports = new MemoryDB();
