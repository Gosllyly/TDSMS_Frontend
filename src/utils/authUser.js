export function isAuthTestUser(user) {
  return Boolean(user?.isTestUser)
}

export function isAuthAdmin(user) {
  // 后端接口变动：以登录返回体 userInfo 中的 role 字段判断管理员（role === 'admin'）
  return user?.role === 'admin'
}
