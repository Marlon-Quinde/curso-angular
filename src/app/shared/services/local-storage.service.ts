import { Service } from '@angular/core';
import CryptoJS from 'crypto-js';
import { environment } from '../../environments/environments';

/** Servicio para guardar y leer datos cifrados en localStorage. */
@Service()
export class LocalStorageService {
  private readonly _secretKey = environment.secretKey;

  /** Convierte la clave en un hash SHA-256. */
  private hashKey(key: string): string {
    return CryptoJS.SHA256(key).toString();
  }

  /** Cifra un texto usando la clave secreta del entorno. */
  private encrypt(text: string): string {
    return CryptoJS.AES.encrypt(text, this._secretKey).toString();
  }

  /** Descifra un texto previamente cifrado. */
  private decrypt(text: string): string {
    return CryptoJS.AES.decrypt(text, this._secretKey).toString(CryptoJS.enc.Utf8);
  }

  /** Guarda un valor cifrado en localStorage. */
  setItem(key: string, value: any) {
    const hashedKey = this.hashKey(key);
    const encryptedValue = this.encrypt(JSON.stringify(value));
    localStorage.setItem(hashedKey, encryptedValue);
  }

  /** Recupera y descifra un valor; devuelve null si no existe o falla. */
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

  /** Elimina de localStorage el valor asociado a la clave. */
  removeItem(key: string) {
    const hashedKey = this.hashKey(key);
    localStorage.removeItem(hashedKey);
  }

  /** Elimina todos los datos almacenados en localStorage. */
  clear() {
    localStorage.clear();
  }
}
