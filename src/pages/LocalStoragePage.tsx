import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  HardDrive,
  Save,
  User,
  Plus,
  Trash2,
  FileText,
  Check,
  Zap,
} from "lucide-react";

// 用户信息类型
interface User {
  name: string;
  email: string;
}

export default function LocalStoragePage() {
  // 1. 字符串存储示例
  const [username, setUsername] = useLocalStorage("demo_username", "");

  // 2. JSON 对象存储示例
  const [user, setUser] = useLocalStorage<User>("demo_user", {
    name: "",
    email: "",
  });

  // 3. 计数器示例
  const [count, setCount] = useLocalStorage("demo_count", 0);

  // 4. 表单数据示例
  const [formData, setFormData] = useLocalStorage("demo_form", {
    title: "",
    description: "",
  });

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
          <HardDrive className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            localStorage
          </h1>
          <p className="text-muted-foreground">浏览器本地键值对存储</p>
        </div>
      </div>

      {/* 数据库状态栏 */}
      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-xl border border-green-100 dark:border-green-800">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          <span className="font-medium text-green-900 dark:text-green-100">持久化存储</span>
        </div>
        <div className="h-4 w-px bg-green-200 dark:bg-green-700" />
        <div className="text-sm text-green-700 dark:text-green-300">
          数据刷新后保持
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-green-900 rounded-full border border-green-200 dark:border-green-700">
          <Check className="w-4 h-4 text-green-500" />
          <span className="text-sm font-medium text-green-800 dark:text-green-200">
            同步操作
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* 左侧: 字符串存储 + 计数器 */}
        <div className="space-y-6 h-full">
          {/* 字符串存储 */}
          <Card className="h-full">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <Save className="w-5 h-5 text-green-500" />
                字符串存储
              </CardTitle>
              <CardDescription>简单字符串持久化</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="输入用户名"
              />
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">当前值</p>
                <p className="font-mono">{username || "(空)"}</p>
              </div>
              <Button
                variant="outline"
                onClick={() => setUsername("")}
                className="w-full"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                清空
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* 中间: 计数器 + 对象存储统计 */}
        <div className="space-y-6 h-full">
          {/* 计数器 */}
          <Card className="h-full">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-orange-500" />
                计数器
              </CardTitle>
              <CardDescription>数值类型持久化</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="flex items-center justify-center gap-4 py-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCount((c) => c - 1)}
                >
                  -
                </Button>
                <span className="text-5xl font-bold w-24 text-center">{count}</span>
                <Button size="icon" onClick={() => setCount((c) => c + 1)}>
                  +
                </Button>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                刷新页面后计数保持
              </p>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setCount(0)}
              >
                重置
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* 右侧: 对象存储 + 表单 */}
        <div className="space-y-6 h-full">
          {/* 对象存储 */}
          <Card className="h-full">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-blue-500" />
                对象存储
              </CardTitle>
              <CardDescription>JSON 数据结构持久化</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>姓名</Label>
                  <Input
                    value={user.name}
                    onChange={(e) => setUser({ ...user, name: e.target.value })}
                    placeholder="姓名"
                  />
                </div>
                <div className="space-y-2">
                  <Label>邮箱</Label>
                  <Input
                    value={user.email}
                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                    placeholder="邮箱"
                  />
                </div>
              </div>
              <pre className="p-3 bg-muted rounded-lg font-mono text-sm overflow-x-auto max-h-24">
                {JSON.stringify(user, null, 2)}
              </pre>
              <Button
                variant="outline"
                onClick={() => setUser({ name: "", email: "" })}
                className="w-full"
              >
                重置
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 表单持久化 - 全宽 */}
      <Card>
        <CardHeader className="border-b">
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-500" />
            表单持久化
          </CardTitle>
          <CardDescription>表单数据自动保存</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="space-y-2">
                <Label>标题</Label>
                <Input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="输入标题"
                />
              </div>
              <div className="space-y-2">
                <Label>描述</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="输入描述"
                  rows={3}
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setFormData({ title: "", description: "" })}
              >
                清空表单
              </Button>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-2">表单数据预览</p>
              <pre className="font-mono text-sm">
                {JSON.stringify(formData, null, 2)}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 特性对比 */}
      <Card>
        <CardHeader>
          <CardTitle>localStorage 特性</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative p-4 rounded-xl bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800">
              <div className="absolute -top-3 left-4 px-3 py-1 bg-green-500 text-white text-xs font-medium rounded-full">
                优点
              </div>
              <div className="space-y-3 mt-2">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>API 简单易用</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>同步操作响应快</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>字符串类型直接存储</span>
                </div>
              </div>
            </div>

            <div className="relative p-4 rounded-xl bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800">
              <div className="absolute -top-3 left-4 px-3 py-1 bg-orange-500 text-white text-xs font-medium rounded-full">
                限制
              </div>
              <div className="space-y-3 mt-2">
                <div className="flex items-center gap-2">
                  <span className="text-orange-600">⚠</span>
                  <span>仅支持字符串</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-orange-600">⚠</span>
                  <span>容量约 5MB</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-orange-600">⚠</span>
                  <span>同步操作可能阻塞 UI</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
