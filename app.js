const express = require('express');
const mongoose = require('mongoose');
const BlogPost = require('./models/BlogPost');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Kết nối MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/blogDB')
    .then(() => console.log('✅ Kết nối MongoDB thành công!'))
    .catch(err => console.error('❌ Lỗi kết nối MongoDB:', err));

// ====================== ROUTES ======================

// Trang chủ - Hiển thị danh sách bài viết (mới nhất lên trên)
app.get('/', async (req, res) => {
    try {
        const posts = await BlogPost.find({}).sort({ createdAt: -1 });
        res.render('index', { posts });
    } catch (err) {
        console.error(err);
        res.send('Có lỗi xảy ra khi tải danh sách bài viết.');
    }
});

// Form tạo bài viết mới
app.get('/blogposts/new', (req, res) => {
    res.render('create');
});

// Lưu bài viết vào MongoDB
app.post('/blogposts/store', async (req, res) => {
    try {
        await BlogPost.create({
            title: req.body.title,
            body: req.body.body
        });
        console.log('Bài viết mới đã được tạo:', req.body.title);
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.send('Có lỗi khi lưu bài viết. Vui lòng thử lại.');
    }
});

// Xem chi tiết bài viết
app.get('/blogposts/:id', async (req, res) => {
    try {
        const post = await BlogPost.findById(req.params.id);
        if (!post) {
            return res.send('Không tìm thấy bài viết!');
        }
        res.render('detail', { post });
    } catch (err) {
        console.error(err);
        res.send('Có lỗi khi tải chi tiết bài viết.');
    }
});

// Khởi động server
app.listen(3000, () => {
    console.log('🚀 Server đang chạy tại: http://localhost:3000');
});