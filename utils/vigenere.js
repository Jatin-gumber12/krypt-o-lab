export function vigenereEncrypt(text, key) {
  if (!key) return "Key cannot be empty";

  text = text.toUpperCase();
  key = key.replace(/[^A-Z]/gi, "").toUpperCase();

  let result = "";
  let j = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (/[A-Z]/.test(char)) {
      const t = char.charCodeAt(0) - 65;
      const k = key[j % key.length].charCodeAt(0) - 65;

      result += String.fromCharCode(((t + k) % 26) + 65);
      j++;
    } else {
      result += char;
    }
  }

  return result;
}

export function vigenereDecrypt(text, key) {
  if (!key) return "Key cannot be empty";

  text = text.toUpperCase();
  key = key.replace(/[^A-Z]/gi, "").toUpperCase();

  let result = "";
  let j = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (/[A-Z]/.test(char)) {
      const t = char.charCodeAt(0) - 65;
      const k = key[j % key.length].charCodeAt(0) - 65;

      result += String.fromCharCode(((t - k + 26) % 26) + 65);
      j++;
    } else {
      result += char;
    }
  }

  return result;
}