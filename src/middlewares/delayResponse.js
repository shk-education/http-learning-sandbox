// 高階関数を使って遅延時間を指定可能にする
const delayResponse = (ms) => {
    return (req, res, next) => {
        setTimeout(() => next(), ms);
    };
};

module.exports = delayResponse;