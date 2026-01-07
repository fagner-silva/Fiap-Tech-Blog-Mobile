import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'techblog_token';

export async function saveToken(token: string) {
  try {
    const isWeb = typeof window !== 'undefined' && typeof window.document !== 'undefined';
    if (isWeb && typeof localStorage !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, token);
      return;
    }

    if (SecureStore && typeof (SecureStore as any).setItemAsync === 'function') {
      await (SecureStore as any).setItemAsync(TOKEN_KEY, token);
      return;
    }

    throw new Error('No secure storage available');
  } catch (err) {
    console.warn('saveToken failed, attempting fallback to localStorage (if available)', err);
    if (typeof localStorage !== 'undefined') {
      try { localStorage.setItem(TOKEN_KEY, token); } catch(e) { console.error('saveToken localStorage failed', e); }
    }
  }
}

export async function getToken(): Promise<string | null> {
  try {
    const isWeb = typeof window !== 'undefined' && typeof window.document !== 'undefined';
    if (isWeb && typeof localStorage !== 'undefined') {
      return localStorage.getItem(TOKEN_KEY);
    }

    if (SecureStore && typeof (SecureStore as any).getItemAsync === 'function') {
      return await (SecureStore as any).getItemAsync(TOKEN_KEY);
    }

    return null;
  } catch (err) {
    console.warn('getToken failed, trying localStorage', err);
    if (typeof localStorage !== 'undefined') return localStorage.getItem(TOKEN_KEY);
    return null;
  }
}

export async function removeToken() {
  try {
    const isWeb = typeof window !== 'undefined' && typeof window.document !== 'undefined';
    if (isWeb && typeof localStorage !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      return;
    }

    if (SecureStore && typeof (SecureStore as any).deleteItemAsync === 'function') {
      await (SecureStore as any).deleteItemAsync(TOKEN_KEY);
      return;
    }

    throw new Error('No secure storage available');
  } catch (err) {
    console.warn('removeToken failed, trying localStorage', err);
    if (typeof localStorage !== 'undefined') {
      try { localStorage.removeItem(TOKEN_KEY); } catch(e) { console.error('removeToken localStorage failed', e); }
    }
  }
}

export function decodeToken(token: string) {
  try {
    if (!token) return null;
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const payload = parts[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4;
    const padded = base64 + (pad === 2 ? '==' : pad === 3 ? '=' : pad === 1 ? '===' : '');

    let json = '';
    if (typeof atob === 'function') {
      json = decodeURIComponent(Array.prototype.map.call(atob(padded), function(c: any) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
    } else if (typeof Buffer !== 'undefined') {
      json = Buffer.from(padded, 'base64').toString('utf8');
    } else {
      const atobFn = (globalThis as any).atob;
      if (typeof atobFn === 'function') {
        json = decodeURIComponent(Array.prototype.map.call(atobFn(padded), function(c: any) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
      } else {
        return null;
      }
    }

    return JSON.parse(json) as any;
  } catch (err) {
    console.warn('decodeToken failed', err);
    return null;
  }
}

export function isProfessorToken(token: string) {
  const payload = decodeToken(token);
  return payload?.perfil === 'professor';
}

export async function logout() {
  await removeToken();
}