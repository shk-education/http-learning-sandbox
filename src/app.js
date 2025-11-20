const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const cors = require('cors');
const bodyParser = require('body-parser');

const demoRoutes = require('./routes/demoRoutes');
const authRoutes = require('./routes/authRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const corsOptions = require('./config/corsOptions');

const app = express();

// ミドルウェア設定
app.use(cors(corsOptions)); // 第4章: CORS設定
app.use(bodyParser.json());
app.use(express.static('public')); // フロントエンド配信
app.use(cookieParser());
app.use(session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { httpOnly: true } // 第4章: セキュリティ属性
}));

// ルーティング設定
app.use('/api/demo', demoRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/payment', paymentRoutes);

module.exports = app;