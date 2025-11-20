// ログ出力用ユーティリティ
const log = (id, msg) => document.getElementById(id).innerText = msg;
let jwtToken = null;

// 1. ステータスコード
async function fetchStatus(code) {
    log('status-log', 'リクエスト送信中...');
    const res = await fetch(`/api/demo/status/${code}`);
    const data = await res.json();
    log('status-log', `Status: ${res.status}\nResponse: ${JSON.stringify(data)}`);
}

// 2. 遅延API
async function fetchSlow() {
    log('slow-log', '通信中... (グルグル表示が必要な場面)');
    const start = Date.now();
    const res = await fetch('/api/demo/slow');
    const elapsed = Date.now() - start;
    log('slow-log', `完了! 経過時間: ${elapsed}ms\nStatus: ${res.status}`);
}

// 3. 認証
async function loginSession() {
    await fetch('/api/auth/session', { method: 'POST' });
    log('auth-log', 'Sessionログイン完了。Cookieがセットされました。\nApplicationタブ > Cookies で確認できます。');
}

async function loginJwt() {
    const res = await fetch('/api/auth/jwt', { method: 'POST' });
    const data = await res.json();
    localStorage.setItem('jwt_token', data.token);
    log('auth-log', `JWTログイン完了。\nApplicationタブ > Local Storage に保存されました。\nToken: ${data.token.substring(0, 20)}...`);
}

async function checkMe() {
    const headers = {};

    // LocalStorage から JWT を取り出す
    const token = localStorage.getItem('jwt_token');
    
    if (token) headers['Authorization'] = `Bearer ${token}`;
    
    const res = await fetch('/api/auth/me', { headers });
    const data = await res.json();
    log('auth-log', JSON.stringify(data, null, 2));
}

// 4 & 5. 決済実験
async function purchaseBad() {
    log('bad-log', '決済リクエスト送信中...');
    const res = await fetch('/api/payment/purchase/bad', { method: 'POST' });
    const data = await res.json();
    // 追記でログを表示
    const current = document.getElementById('bad-log').innerText;
    document.getElementById('bad-log').innerText = `残高: ${data.currentBalance} (Status: ${res.status})\n` + current;
}

async function purchaseGood() {
    // 画面を開いたタイミングなどでIDを生成（連打しても同じIDを使う）
    const idempotencyKey = 'req_' + new Date().getMinutes(); 
    
    log('good-log', `Key: ${idempotencyKey} で送信中...`);
    const res = await fetch('/api/payment/purchase/good', { 
        method: 'POST',
        headers: { 'Idempotency-Key': idempotencyKey }
    });
    const data = await res.json();
    
    const current = document.getElementById('good-log').innerText;
    // エラーならエラーメッセージを表示
    const msg = res.ok ? `残高: ${data.currentBalance}` : `エラー: ${data.error}`;
    document.getElementById('good-log').innerText = `${msg} (Status: ${res.status})\n` + current;
}