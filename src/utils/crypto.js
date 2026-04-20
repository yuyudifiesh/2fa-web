/**
 * 加密工具函数
 */

/**
 * 创建字符串的SHA-256哈希
 * @param {string} str - 要哈希的字符串
 * @returns {Promise<string>} - 返回十六进制格式的哈希值
 */
export async function createHash(str) {
  // 将字符串编码为UTF-8
  const encoder = new TextEncoder()
  const data = encoder.encode(str)
  
  // 使用Web Crypto API生成哈希
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  
  // 将结果转换为十六进制字符串
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

/**
 * 验证密码是否与存储的哈希匹配
 * @param {string} password - 输入的密码
 * @returns {Promise<boolean>} - 返回是否匹配
 */
export async function verifyPassword(password) {
  const storedHash = localStorage.getItem('masterPasswordHash')
  if (!storedHash) {
    // 如果没有设置主密码，则视为验证通过
    return true
  }
  
  const inputHash = await createHash(password)
  return inputHash === storedHash
}

/**
 * 加密数据
 * @param {any} data - 要加密的数据
 * @param {string} password - 用于加密的密码
 * @returns {Promise<string>} - 返回加密后的字符串
 */
export async function encryptData(data, password) {
  // 注意：这是一个简化的加密实现
  // 在生产环境中，您需要使用更安全的加密方法
  const jsonString = JSON.stringify(data)
  const encoder = new TextEncoder()
  const dataBuffer = encoder.encode(jsonString)
  
  // 简单的异或加密（仅用于演示目的）
  const passwordHash = await createHash(password)
  const keyBuffer = hexToArrayBuffer(passwordHash.substring(0, 32)) // 取前32个字符作为密钥
  
  const encrypted = new Uint8Array(dataBuffer.length)
  for (let i = 0; i < dataBuffer.length; i++) {
    encrypted[i] = dataBuffer[i] ^ keyBuffer[i % keyBuffer.length]
  }
  
  return btoa(String.fromCharCode(...encrypted))
}

/**
 * 解密数据
 * @param {string} encryptedData - 加密的数据字符串
 * @param {string} password - 用于解密的密码
 * @returns {Promise<any>} - 返回解密后的数据
 */
export async function decryptData(encryptedData, password) {
  // 注意：这是一个简化的解密实现
  // 在生产环境中，您需要使用更安全的解密方法
  try {
    const encryptedBuffer = new Uint8Array(atob(encryptedData).split('').map(c => c.charCodeAt(0)))
    
    const passwordHash = await createHash(password)
    const keyBuffer = hexToArrayBuffer(passwordHash.substring(0, 32)) // 取前32个字符作为密钥
    
    const decrypted = new Uint8Array(encryptedBuffer.length)
    for (let i = 0; i < encryptedBuffer.length; i++) {
      decrypted[i] = encryptedBuffer[i] ^ keyBuffer[i % keyBuffer.length]
    }
    
    const decoder = new TextDecoder()
    const decryptedString = decoder.decode(decrypted)
    
    return JSON.parse(decryptedString)
  } catch (error) {
    console.error('解密失败:', error)
    throw new Error('解密失败，可能是密码错误或数据损坏')
  }
}

/**
 * 将十六进制字符串转换为ArrayBuffer
 * @param {string} hex - 十六进制字符串
 * @returns {Uint8Array} - ArrayBuffer
 */
function hexToArrayBuffer(hex) {
  const bytes = new Uint8Array(hex.length / 2)
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substr(i * 2, 2), 16)
  }
  return bytes
}