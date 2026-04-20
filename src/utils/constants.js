// 应用程序常量配置
export const APP_CONSTANTS = {
  TOTP_PERIOD: 30, // TOTP刷新周期（秒）
  TOTP_DIGITS: 6,  // TOTP位数
  ALGORITHM: 'SHA1', // TOTP算法
  STORAGE_KEY: 'totp_accounts', // 存储密钥
  MASTER_PASSWORD_KEY: 'master_password_hash', // 主密码哈希存储键
  ENCRYPTION_KEY: 'encryption_key', // 加密密钥存储键
  DEFAULT_ACCOUNT_NAME: 'New Account', // 默认账户名称
  QR_SCAN_TIMEOUT: 10000, // 二维码扫描超时时间（毫秒）
  MAX_ACCOUNTS: 100 // 最大账户数量
}

// 错误消息
export const ERROR_MESSAGES = {
  INVALID_SECRET: 'Invalid secret key provided',
  INVALID_QR_CODE: 'Invalid QR code format',
  DECRYPTION_FAILED: 'Failed to decrypt account data',
  ENCRYPTION_FAILED: 'Failed to encrypt account data',
  MASTER_PASSWORD_REQUIRED: 'Master password is required',
  WRONG_MASTER_PASSWORD: 'Wrong master password entered',
  QR_NOT_SUPPORTED: 'QR scanning is not supported on this device',
  CAMERA_ACCESS_DENIED: 'Camera access was denied'
}