export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('sakura-arcade-' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function write(key, value) {
  try {
    localStorage.setItem('sakura-arcade-' + key, JSON.stringify(value));
  } catch {
    // A private or full storage area still allows playing.
  }
}

export function listed(key) {
  const value = read(key, []);
  return Array.isArray(value) ? value.filter((entry) => typeof entry === 'string') : [];
}

export function visit(id) {
  write('recent', [id, ...listed('recent').filter((entry) => entry !== id)].slice(0, 12));
}
