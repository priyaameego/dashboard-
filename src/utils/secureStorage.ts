// Secure Obfuscated Storage Utility
// Scrambles and encodes stored data so plain JSON is not readable in DevTools

const SALT = 'PayroleHR_Sec_2026';

// Scramble text with basic XOR + Base64 encoding
export const encryptData = (data: any): string => {
  try {
    const jsonStr = JSON.stringify(data);
    let scrambled = '';
    for (let i = 0; i < jsonStr.length; i++) {
      scrambled += String.fromCharCode(jsonStr.charCodeAt(i) ^ SALT.charCodeAt(i % SALT.length));
    }
    return btoa(scrambled);
  } catch {
    return '';
  }
};

// Decrypt scrambled Base64 string
export const decryptData = <T>(encodedStr: string | null, defaultValue: T): T => {
  if (!encodedStr) return defaultValue;
  try {
    const raw = atob(encodedStr);
    let decrypted = '';
    for (let i = 0; i < raw.length; i++) {
      decrypted += String.fromCharCode(raw.charCodeAt(i) ^ SALT.charCodeAt(i % SALT.length));
    }
    return JSON.parse(decrypted);
  } catch {
    return defaultValue;
  }
};

// Clean legacy plain-text keys from storage
export const cleanupLegacyPlainKeys = () => {
  const legacyKeys = [
    'payrole_hr_attendance_v2',
    'payrole_hr_auth_user',
    'payrole_hr_employees_v2',
    'payrole_hr_leaves_v2',
    'payrole_hr_payroll_amount',
    'payrole_hr_payroll_status',
    'payrole_hr_payroll_subtext',
    'payrole_hr_auth_user'
  ];
  legacyKeys.forEach(k => localStorage.removeItem(k));
};
