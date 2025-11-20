// メモリ内データベース（再起動でリセット）
const processedKeys = new Set();
let balance = 10000;

exports.purchaseBad = (req, res) => {
    // 研修ポイント: 連打すると何度も実行されてしまう（非べき等）
    balance -= 1000;
    console.log(`[BAD] 決済実行。残高: ${balance}`);
    res.json({ message: '決済完了（対策なし）', currentBalance: balance });
};

exports.purchaseGood = (req, res) => {
    const idempotencyKey = req.headers['idempotency-key'];

    // 研修ポイント: べき等性キーのチェック
    if (!idempotencyKey) {
        return res.status(400).json({ error: 'Idempotency-Keyヘッダーが必要です' });
    }

    if (processedKeys.has(idempotencyKey)) {
        console.log(`[GOOD] 重複リクエストをブロック: ${idempotencyKey}`);
        return res.status(409).json({ error: 'この注文は既に処理されています（二重決済防止）' });
    }

    // 処理実行
    processedKeys.add(idempotencyKey);
    balance -= 1000;
    console.log(`[GOOD] 決済実行: ${idempotencyKey}。残高: ${balance}`);
    
    res.json({ message: '決済完了（安全）', currentBalance: balance });
};