const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/find-pets', require('./routes/findPets'));
app.use('/api/adoptions', require('./routes/adoptions'));
app.use('/api/shops', require('./routes/shops'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    message: '宠萌服务站 API 运行正常'
  });
});

// API 文档
app.get('/api', (req, res) => {
  res.json({
    name: '宠萌服务站 API',
    version: '1.0.0',
    endpoints: {
      auth: ['/api/auth/register', '/api/auth/login', '/api/auth/me', '/api/auth/admin/login'],
      users: ['/api/users'],
      findPets: ['/api/find-pets'],
      adoptions: ['/api/adoptions'],
      shops: ['/api/shops'],
      products: ['/api/products'],
      orders: ['/api/orders']
    }
  });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: '服务器内部错误' });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({ message: 'API 接口不存在' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('========================================');
  console.log('🚀 宠萌服务站后端服务已启动');
  console.log(`📡 服务地址: http://localhost:${PORT}`);
  console.log(`📖 API文档: http://localhost:${PORT}/api`);
  console.log(`💓 健康检查: http://localhost:${PORT}/api/health`);
  console.log('========================================');
  console.log('');
  console.log('默认账号:');
  console.log('  管理员: admin / admin123');
  console.log('  用户: 13800138000 / 123456');
  console.log('========================================');
});
