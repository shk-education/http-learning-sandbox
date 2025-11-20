const basicAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // 簡易実装: admin / password
    if (!authHeader || authHeader !== 'Basic YWRtaW46cGFzc3dvcmQ=') {
        res.setHeader('WWW-Authenticate', 'Basic realm="Training Realm"');
        return res.status(401).send('Authentication required');
    }
    next();
};

module.exports = basicAuth;