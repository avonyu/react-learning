import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { Moon, Sun, LogIn, LogOut, Palette, User, Check, Zap } from 'lucide-react';

export default function ContextDemoPage() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, login, logout } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    await login(email, password);
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl shadow-lg">
          <Palette className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            React Context
          </h1>
          <p className="text-muted-foreground">学习使用 React Context 进行状态管理</p>
        </div>
      </div>

      {/* 状态栏 */}
      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-xl border border-purple-100 dark:border-purple-800">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          <span className="font-medium text-purple-900 dark:text-purple-100">状态管理</span>
        </div>
        <div className="h-4 w-px bg-purple-200 dark:bg-purple-700" />
        <div className="text-sm text-purple-700 dark:text-purple-300">
          Context API
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-purple-900 rounded-full border border-purple-200 dark:border-purple-700">
          <Check className="w-4 h-4 text-green-500" />
          <span className="text-sm font-medium text-purple-800 dark:text-purple-200">
            内置 API
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 主题切换 - 左侧 */}
        <Card>
          <CardHeader className="border-b">
            <div className="flex items-center gap-2">
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-purple-500" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-500" />
              )}
              <CardTitle>Theme Context</CardTitle>
            </div>
            <CardDescription>全局主题状态管理</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            {/* 当前状态 */}
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    theme === 'dark' ? 'bg-slate-800' : 'bg-yellow-100'
                  }`}
                >
                  {theme === 'dark' ? (
                    <Moon className="w-5 h-5" />
                  ) : (
                    <Sun className="w-5 h-5 text-yellow-600" />
                  )}
                </div>
                <div>
                  <p className="font-medium">当前主题</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {theme} Mode
                  </p>
                </div>
              </div>
              <Button onClick={toggleTheme} variant="outline">
                切换
              </Button>
            </div>

            {/* 预览区域 */}
            <div className="space-y-2">
              <p className="text-sm font-medium">主题预览</p>
              <div
                className="p-4 rounded-xl border-2 transition-all duration-300"
                style={{
                  backgroundColor: theme === 'dark' ? '#1e1e1e' : '#f8fafc',
                  borderColor: theme === 'dark' ? '#3b3b3b' : '#e2e8f0',
                }}
              >
                <p
                  className="font-semibold"
                  style={{ color: theme === 'dark' ? '#fff' : '#1e293b' }}
                >
                  主题感知卡片
                </p>
                <p
                  className="text-sm mt-1"
                  style={{ color: theme === 'dark' ? '#a1a1aa' : '#64748b' }}
                >
                  这个卡片会根据主题自动调整样式
                </p>
                <div className="flex gap-2 mt-3">
                  <div className="w-8 h-8 rounded bg-blue-500" />
                  <div className="w-8 h-8 rounded bg-green-500" />
                  <div className="w-8 h-8 rounded bg-red-500" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 认证 - 右侧 */}
        <Card>
          <CardHeader className="border-b">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-blue-500" />
              <CardTitle>Auth Context</CardTitle>
            </div>
            <CardDescription>用户认证状态管理</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            {isAuthenticated ? (
              <div className="space-y-6">
                {/* 用户信息卡片 */}
                <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-xl border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center">
                      <User className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-green-800 dark:text-green-200">
                        {user?.name}
                      </p>
                      <p className="text-sm text-green-600 dark:text-green-400">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-green-200 dark:border-green-800">
                    <p className="text-sm text-green-700 dark:text-green-300">
                      登录状态: 已认证 ✓
                    </p>
                  </div>
                </div>
                <Button onClick={logout} variant="destructive" className="w-full">
                  <LogOut className="w-4 h-4 mr-2" />
                  退出登录
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    💡 提示：输入任意邮箱和密码即可登录
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="email">邮箱地址</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">密码</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                    />
                  </div>
                  <Button
                    onClick={handleLogin}
                    disabled={isLoading}
                    className="w-full"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    {isLoading ? '登录中...' : '立即登录'}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 代码说明 */}
      <Card>
        <CardHeader>
          <CardTitle>Context 使用总结</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative p-4 rounded-xl bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800">
              <div className="absolute -top-3 left-4 px-3 py-1 bg-purple-500 text-white text-xs font-medium rounded-full">
                适用场景
              </div>
              <div className="space-y-3 mt-2">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>全局主题/语言</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>用户认证状态</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>国际化</span>
                </div>
              </div>
            </div>

            <div className="relative p-4 rounded-xl bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800">
              <div className="absolute -top-3 left-4 px-3 py-1 bg-orange-500 text-white text-xs font-medium rounded-full">
                注意事项
              </div>
              <div className="space-y-3 mt-2">
                <div className="flex items-center gap-2">
                  <span className="text-orange-600">⚠</span>
                  <span>避免过度使用</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-orange-600">⚠</span>
                  <span>合理拆分 Context</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-orange-600">⚠</span>
                  <span>注意性能优化</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
