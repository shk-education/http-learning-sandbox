module.exports = {
    // 研修ポイント: ここを許可しないオリジンからアクセスするとCORSエラーになる
    origin: 'http://localhost:3000', 
    credentials: true, // Cookieを許可
    methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE']
};