exports.getStatus = (req, res) => {
    const code = parseInt(req.params.code);
    
    // 研修ポイント: ステータスコードによる振る舞いの違い
    if (code === 500) {
        return res.status(500).json({ error: 'Internal Server Error (シミュレーション)' });
    }
    if (code === 404) {
        return res.status(404).json({ error: 'Resource Not Found (シミュレーション)' });
    }
    
    res.status(200).json({ message: '200 OK: 正常なレスポンスです' });
};

exports.getSlowResponse = (req, res) => {
    // 研修ポイント: 504 Gateway Timeout や UX低下の体験
    res.status(200).json({ message: 'お待たせしました。重い処理が完了しました。' });
};