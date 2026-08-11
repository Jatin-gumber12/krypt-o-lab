export const affineEncrypt = (text, a, b) => {
  let result = "";

  for (let char of text) {
    if (/[a-z]/.test(char)) {
      const x = char.charCodeAt(0) - 97;
      const encrypted = (a * x + b) % 26;
      result += String.fromCharCode(encrypted + 97);
    }
    else if (/[A-Z]/.test(char)) {
      const x = char.charCodeAt(0) - 65;
      const encrypted = (a * x + b) % 26;
      result += String.fromCharCode(encrypted + 65);
    }
    else {
      // 🔥 IMPORTANT: preserve non-alphabet chars
      result += char;
    }
  }

  return result;
};

// Modular inverse
const modInverse = (a, m) => {
  a = ((a % m) + m) % m;
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) return x;
  }
  return null;
};

export const affineDecrypt = (text, a, b) => {
  let result = "";
  const a_inv = modInverse(a, 26);

  if (!a_inv) return "Invalid key";

  for (let char of text) {
    if (/[a-z]/.test(char)) {
      const y = char.charCodeAt(0) - 97;
      const decrypted = (a_inv * (y - b + 26)) % 26;
      result += String.fromCharCode(decrypted + 97);
    }
    else if (/[A-Z]/.test(char)) {
      const y = char.charCodeAt(0) - 65;
      const decrypted = (a_inv * (y - b + 26)) % 26;
      result += String.fromCharCode(decrypted + 65);
    }
    else {
      result += char;
    }
  }

  return result;
};