export function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

export function validatePassword(password) {
  return password && password.length >= 6;
}

export function validateConfigKey(key) {
  return key.length >= 100 && key.length <= 1000;
}
