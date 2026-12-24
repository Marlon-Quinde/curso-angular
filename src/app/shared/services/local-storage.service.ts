import { Service } from '@angular/core';
import CryptoJS from 'crypto-js';
import { environment } from '../../environments/environments';

@Service()
export class LocalStorageService {
  private readonly _secretKey = environment.secretKey;

  private hashKey(key: string): string {
    return CryptoJS.SHA256(key).toString();
  }

  private encrypt(text: string): string {
    return CryptoJS.AES.encrypt(text, this._secretKey).toString();
  }

  private decrypt(text: string): string {
    return CryptoJS.AES.decrypt(text, this._secretKey).toString(CryptoJS.enc.Utf8);
  }

  setItem(key: string, value: any) {
    const hashedKey = this.hashKey(key);
    const encryptedValue = this.encrypt(JSON.stringify(value));
    localStorage.setItem(hashedKey, encryptedValue);
  }

  getItem<T = any>(key: string): T | null {
    const hashedKey = this.hashKey(key);
    const encryptedValue = localStorage.getItem(hashedKey);

    if (!encryptedValue) return null;

    const decryptedValue = this.decrypt(encryptedValue);
    try {
      return JSON.parse(decryptedValue) as T;
    } catch {
      return null;
    }
  }

  removeItem(key: string) {
    const hashedKey = this.hashKey(key);
    localStorage.removeItem(hashedKey);
  }

  clear() {
    localStorage.clear();
  }
}
