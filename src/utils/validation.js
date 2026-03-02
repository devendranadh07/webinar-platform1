export function required(value) {
  return value ? null : "This field is required"
}

export function email(value) {
  if (!value) return "Email is required"
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(value) ? null : "Enter a valid email"
}

export function minLength(len) {
  return (value) => (value && value.length >= len ? null : `Minimum ${len} characters`)
}
