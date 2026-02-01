/** 身分證字號 Luhn 校驗（台灣身分證規則） */
export function validateIdNumber(id: string): boolean {
  const re = /^[A-Z][0-9]{9}$/
  if (!re.test(id)) return false
  const weights = [1, 9, 8, 7, 6, 5, 4, 3, 2, 1]
  const map: Record<string, number> = {
    A: 10, B: 11, C: 12, D: 13, E: 14, F: 15, G: 16, H: 17, I: 34, J: 18,
    K: 19, L: 20, M: 21, N: 22, O: 35, P: 23, Q: 24, R: 25, S: 26, T: 27,
    U: 28, V: 29, W: 32, X: 30, Y: 31, Z: 33,
  }
  const first = map[id[0]]
  if (first == null) return false
  const n0 = Math.floor(first / 10)
  const n1 = first % 10
  let sum = n0 * weights[0] + n1 * weights[1]
  for (let i = 2; i <= 9; i++) {
    sum += parseInt(id[i], 10) * weights[i]
  }
  return sum % 10 === 0
}

/** 手機號碼格式（台灣 09 開頭 10 碼） */
export function validateMobile(phone: string): boolean {
  return /^09[0-9]{8}$/.test(phone.replace(/\s/g, ''))
}

/** 銀行帳號去格式化（移除 -） */
export function stripAccountNumber(value: string): string {
  return value.replace(/-/g, '').trim()
}
