const jwt = require('jsonwebtoken');

// セッション方式のログイン
exports.loginSession = (req, res) => {
    // 簡易認証（誰でもOK）
    req.session.user = { id: 'user_123', name: 'Session User' };
    res.status(200).json({ message: 'セッションログイン成功。Cookieを確認してください。' });
};

// JWT方式のログイン
exports.loginJwt = (req, res) => {
    const payload = { id: 'user_456', name: 'JWT User' };
    const token = jwt.sign(payload, 'secret-key', { expiresIn: '1h' });
    
    // トークンをレスポンスボディで返す（ステートレス）
    res.status(200).json({ 
        message: 'JWTログイン成功。トークンを保存してください。',
        token: token 
    });
};

exports.checkState = (req, res) => {
    // セッションとヘッダーの両方をチェックして表示
    const sessionUser = req.session.user;
    const authHeader = req.headers.authorization;

    // JWT の署名検証を行う（Authorization: Bearer <token> を想定）
    const jwtResult = {
        present: false,
        valid: false,
        decoded: null,
        error: null
    };

    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.slice(7).trim();
        jwtResult.present = true;
        try {
            // 秘密鍵は開発用サンプルの 'secret-key' を使用
            // 本番では環境変数（process.env.JWT_SECRET 等）を使ってください
            const decoded = jwt.verify(token, 'secret-key');
            jwtResult.valid = true;
            jwtResult.decoded = decoded;
        } catch (err) {
            // err.name は 'TokenExpiredError' や 'JsonWebTokenError' など
            jwtResult.error = err && err.name ? err.name : 'UnknownError';
        }
    }

    res.json({
        session_status: sessionUser ? `ログイン中 (${sessionUser.name})` : '未ログイン',
        jwt: jwtResult
    });
};