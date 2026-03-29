// Web Worker (NO imports, pure JS)

// --- Helpers ---
function normalize(num) {
    if (!num.includes('.')) return num + '.0';
    return num;
}

function multiply(a, b) {
    a = normalize(a);
    b = normalize(b);

    const aDec = a.split('.')[1].length;
    const bDec = b.split('.')[1].length;

    const aInt = a.replace('.', '');
    const bInt = b.replace('.', '');

    const result = BigInt(aInt) * BigInt(bInt);
    const decimalPlaces = aDec + bDec;

    let str = result.toString().padStart(decimalPlaces + 1, '0');

    const intPart = str.slice(0, -decimalPlaces);
    const decPart = str.slice(-decimalPlaces);

    return intPart + '.' + decPart;
}

function divide(a, b, precision = 16) {
    a = normalize(a);
    b = normalize(b);

    const scale = BigInt(10 ** precision);

    const aNum = BigInt(a.replace('.', ''));
    const bNum = BigInt(b.replace('.', ''));

    const aDec = a.split('.')[1].length;
    const bDec = b.split('.')[1].length;

    const scaled = aNum * scale * BigInt(10 ** bDec);
    const divisor = bNum * BigInt(10 ** aDec);

    const result = scaled / divisor;

    let str = result.toString().padStart(precision + 1, '0');

    const intPart = str.slice(0, -precision);
    const decPart = str.slice(-precision);

    return intPart + '.' + decPart;
}

function formatFixed(str, decimals = 16) {
    if (!str.includes('.')) return str + '.' + '0'.repeat(decimals);
    const [i, d] = str.split('.');
    return i + '.' + (d + '0'.repeat(decimals)).slice(0, decimals);
}

// --- Worker listener ---
self.onmessage = (e) => {
    const { type, value, factor } = e.data;

    try {
        let result;

        if (type === 'lyToKm') {
            result = multiply(value, factor);
        } else {
            result = divide(value, factor, 16);
        }

        result = formatFixed(result, 16);

        self.postMessage({ success: true, result });
    } catch (err) {
        self.postMessage({ success: false });
    }
};