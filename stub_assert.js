export function assert(condition, message) {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
}

export function assertNotReached(message) {
  throw new Error(message || 'Unreachable code reached');
}
