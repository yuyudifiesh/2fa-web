/**
 * OTP URI 解析工具
 * 解析 otpauth:// URI 格式的二维码数据
 */

export function parseOtpAuthUri(uri) {
  try {
    // 验证URI格式
    if (!uri.startsWith('otpauth://')) {
      throw new Error('Invalid otpauth URI: must start with otpauth://');
    }

    // 解析URI
    const url = new URL(uri);
    
    // 获取协议部分 (totp/hotp)
    const protocol = url.hostname;
    if (protocol !== 'totp' && protocol !== 'hotp') {
      throw new Error('Invalid otpauth protocol: must be totp or hotp');
    }

    // 获取路径部分 (账户名称)
    let label = url.pathname.replace('/','');
    if (label.startsWith('/') ) {
      label = label.substring(1);
    }
    
    // 解析查询参数
    const params = {};
    for (const [key, value] of url.searchParams.entries()) {
      params[key] = value;
    }

    // 验证必要参数
    if (!params.secret) {
      throw new Error('Missing secret parameter in otpauth URI');
    }

    // 创建账户对象
    const account = {
      protocol,
      issuer: params.issuer || '',
      label: label || params.label || 'New Account',
      secret: params.secret,
      algorithm: params.algorithm || 'SHA1',
      digits: parseInt(params.digits) || 6,
      period: parseInt(params.period) || 30,
      counter: params.counter ? parseInt(params.counter) : undefined
    };

    return account;
  } catch (error) {
    console.error('Error parsing otpauth URI:', error.message);
    throw error;
  }
}

/**
 * 验证TOTP密钥是否有效
 */
export function isValidSecret(secret) {
  // 移除空格并转换为大写
  const cleanSecret = secret.replace(/\s/g, '').toUpperCase();
  
  // 基本验证：长度必须是8的倍数，且只包含Base32字符
  const base32Regex = /^[A-Z2-7]+=*$/;
  return cleanSecret.length > 0 && 
         cleanSecret.length % 8 === 0 && 
         base32Regex.test(cleanSecret);
}