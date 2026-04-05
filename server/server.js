const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 3000;

// 정적 파일 제공(public 폴더에 HTML/JS/CSS가 위치)
app.use(express.static(path.join(__dirname, '..', 'public')));

// CORS 허용 (필요한 경우)
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 더미 데이터 (실무에서는 데이터베이스 사용)
const posts = [];
for (let i = 1; i <= 100; i++) {
    posts.push({
        id: i,
        title: `게시물 ${i}`,
        content: `이것은 ${i}번째 게시물의 내용입니다. 실무에서는 데이터베이스에서 가져옵니다.`,
        author: `작성자${i}`,
        createdAt: new Date().toISOString()
    });
}

// API 엔드포인트: 게시물 목록 (페이징 지원)
app.get('/api/posts', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedPosts = posts.slice(startIndex, endIndex);
    const totalCount = posts.length;

    res.json({
        posts: paginatedPosts,
        totalCount,
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit)
    });
});

// API 엔드포인트: 단일 게시물
app.get('/api/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);
    if (post) {
        res.json(post);
    } else {
        res.status(404).json({ error: '게시물을 찾을 수 없습니다.' });
    }
});

// 더미 사용자 저장소
const users = [];

// 회원가입 API
app.post('/api/signup', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        if (req.headers.accept && req.headers.accept.includes('text/html')) {
            return res.status(400).redirect('/signup.html');
        }
        return res.status(400).json({ error: '이름, 이메일, 비밀번호를 모두 입력하세요.' });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        if (req.headers.accept && req.headers.accept.includes('text/html')) {
            return res.status(409).redirect('/signup.html');
        }
        return res.status(409).json({ error: '이미 사용 중인 이메일입니다.' });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        createdAt: new Date().toISOString()
    };
    users.push(newUser);

    if (req.headers.accept && req.headers.accept.includes('text/html')) {
        return res.status(201).redirect('/login.html');
    }

    res.status(201).json({ message: '회원가입이 완료되었습니다.', user: { id: newUser.id, name: newUser.name, email: newUser.email } });
});

// 로그인 API
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        if (req.headers.accept && req.headers.accept.includes('text/html')) {
            return res.status(400).redirect('/login.html');
        }
        return res.status(400).json({ error: '이메일과 비밀번호를 모두 입력하세요.' });
    }

    const user = users.find(u => u.email === email);
    if (!user || user.password !== password) {
        if (req.headers.accept && req.headers.accept.includes('text/html')) {
            return res.status(401).redirect('/login.html');
        }
        return res.status(401).json({ error: '이메일 또는 비밀번호가 일치하지 않습니다.' });
    }

    if (req.headers.accept && req.headers.accept.includes('text/html')) {
        return res.redirect('/index.html');
    }

    res.json({ message: '로그인 성공', user: { id: user.id, name: user.name, email: user.email } });
});

// 회원 목록 조회 API
app.get('/api/users', (req, res) => {
    const safeUsers = users.map(({ password, ...user }) => user);
    res.json({ users: safeUsers });
    console.log(safeUsers);
});

// 서버 시작
app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT}에서 실행 중입니다.`);
    console.log('API 엔드포인트:');
    console.log('- GET /api/posts?page=1&limit=5 : 게시물 목록');
    console.log('- GET /api/posts/1 : 단일 게시물');
    console.log('- POST /api/signup : 회원가입 요청');
    console.log('- POST /api/login : 로그인 요청');
    console.log('- GET /api/users : 회원 목록 조회');
});