import CryptoJS from "crypto-js";

export function aesEncrypt(text, key) {
  return CryptoJS.AES.encrypt(text, key).toString();
}

export function aesDecrypt(cipher, key) {
  const bytes = CryptoJS.AES.decrypt(cipher, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}