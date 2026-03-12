import { useState, useEffect } from "react";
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
import type { DBItem } from "@/lib/indexedDB";
import {
  addItem,
  getAllItems,
  deleteItem,
  clearAllItems,
  getDBInfo,
} from "@/lib/indexedDB";
import {
  Database,
  Plus,
  Trash2,
  Key,
  FileJson,
  Clock,
  Zap,
  HardDrive,
  Search,
} from "lucide-react";

export default function IndexedDBPage() {
  const [items, setItems] = useState<DBItem[]>([]);
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [dbInfo, setDbInfo] = useState<{
    name: string;
    version: number;
  } | null>(null);

  // 加载数据
  const loadItems = async () => {
    try {
      const data = await getAllItems();
      setItems(
        data.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        ),
      );
    } catch (err) {
      console.error("加载数据失败:", err);
    }
  };

  // 获取数据库信息
  const fetchDBInfo = async () => {
    try {
      const info = await getDBInfo();
      setDbInfo(info);
    } catch (err) {
      console.error("获取数据库信息失败:", err);
    }
  };

  useEffect(() => {
    loadItems();
    fetchDBInfo();
  }, []);

  // 添加数据
  const handleAdd = async () => {
    if (!key.trim() || !value.trim()) return;

    setLoading(true);
    try {
      await addItem({
        key: key.trim(),
        value: value.trim(),
        createdAt: new Date(),
      });
      setKey("");
      setValue("");
      await loadItems();
    } catch (err) {
      console.error("添加数据失败:", err);
    } finally {
      setLoading(false);
    }
  };

  // 删除数据
  const handleDelete = async (id: number) => {
    try {
      await deleteItem(id);
      await loadItems();
    } catch (err) {
      console.error("删除数据失败:", err);
    }
  };

  // 清空所有
  const handleClear = async () => {
    try {
      await clearAllItems();
      await loadItems();
    } catch (err) {
      console.error("清空数据失败:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
          <Database className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            IndexedDB
          </h1>
          <p className="text-muted-foreground">浏览器内置 NoSQL 数据库</p>
        </div>
      </div>

      {/* 主要内容区域 - 全宽设计 */}
      <div className="grid gap-6">
        {/* 数据库状态栏 */}
        {dbInfo && (
          <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl border border-blue-100 dark:border-blue-800">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900 dark:text-blue-100">数据库</span>
            </div>
            <div className="h-4 w-px bg-blue-200 dark:bg-blue-700" />
            <div className="font-mono text-sm text-blue-700 dark:text-blue-300">
              {dbInfo.name}
            </div>
            <div className="h-4 w-px bg-blue-200 dark:bg-blue-700" />
            <div className="flex items-center gap-2">
              <span className="text-sm text-blue-600 dark:text-blue-400">v{dbInfo.version}</span>
            </div>
            <div className="flex-1" />
            <div className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-blue-900 rounded-full border border-blue-200 dark:border-blue-700">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                {items.length} 条记录
              </span>
            </div>
          </div>
        )}

        {/* 添加数据卡片 - 全宽 */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-blue-500" />
              添加新数据
            </CardTitle>
            <CardDescription>向 IndexedDB 中存储键值对数据</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <Label className="mb-2 block">键名 (Key)</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="例如: username, settings, cache"
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex-1">
                <Label className="mb-2 block">值 (Value)</Label>
                <div className="relative">
                  <FileJson className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="输入对应的值"
                    className="pl-10"
                    onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                  />
                </div>
              </div>
              <Button
                onClick={handleAdd}
                disabled={loading || !key.trim() || !value.trim()}
                className="px-8"
              >
                {loading ? "添加中..." : "添加"}
              </Button>
              {items.length > 0 && (
                <Button
                  variant="destructive"
                  onClick={handleClear}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  清空
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* 数据展示区域 */}
        <div className="grid md:grid-cols-4 gap-4 h-full">
          {/* 左侧 - 统计信息 */}
          <div className="space-y-4 h-full">
            <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-0">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">总记录数</p>
                    <p className="text-4xl font-bold mt-1">{items.length}</p>
                  </div>
                  <Database className="w-12 h-12 text-blue-200 opacity-50" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  快速查询
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  在浏览器开发者工具中查看:
                </p>
                <code className="text-xs bg-muted p-2 rounded block mt-2">
                  Application → IndexedDB
                </code>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <HardDrive className="w-4 h-4" />
                  存储优势
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>容量无限制</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>支持索引</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>异步操作</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>事务支持</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧 - 数据列表 */}
          <div className="md:col-span-3 h-full">
            <Card className="h-full flex flex-col">
              <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2">
                  <FileJson className="w-5 h-5 text-indigo-500" />
                  数据列表
                </CardTitle>
                <CardDescription>
                  {items.length === 0 ? "暂无数据，点击上方添加" : `共 ${items.length} 条记录，最新在前`}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0 flex-1 overflow-auto">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                    <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
                      <Database className="w-10 h-10 opacity-30" />
                    </div>
                    <p className="text-lg font-medium">暂无数据</p>
                    <p className="text-sm">在上方添加你的第一条记录</p>
                  </div>
                ) : (
                  <div className="divide-y">
                    {items.map((item, index) => (
                      <div
                        key={item.id}
                        className="group flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center text-sm font-medium text-blue-600 dark:text-blue-400">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0 grid grid-cols-2 gap-4">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-muted-foreground mb-1">
                              <Key className="w-3 h-3" />
                              <span className="text-xs">Key</span>
                            </div>
                            <p className="font-mono font-medium truncate">{item.key}</p>
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-muted-foreground mb-1">
                              <FileJson className="w-3 h-3" />
                              <span className="text-xs">Value</span>
                            </div>
                            <p className="text-muted-foreground truncate">{item.value}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {new Date(item.createdAt).toLocaleString()}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                          onClick={() => item.id && handleDelete(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* 底部对比卡片 */}
      <Card>
        <CardHeader>
          <CardTitle>localStorage vs IndexedDB 对比</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative p-4 rounded-xl bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800">
              <div className="absolute -top-3 left-4 px-3 py-1 bg-green-500 text-white text-xs font-medium rounded-full">
                localStorage
              </div>
              <div className="space-y-3 mt-2">
                <div className="flex justify-between items-center py-2 border-b border-green-200 dark:border-green-800">
                  <span className="text-sm text-muted-foreground">容量</span>
                  <span className="font-medium">~5MB</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-green-200 dark:border-green-800">
                  <span className="text-sm text-muted-foreground">数据类型</span>
                  <span className="font-medium">仅字符串</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-green-200 dark:border-green-800">
                  <span className="text-sm text-muted-foreground">API</span>
                  <span className="font-medium">同步</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">适用场景</span>
                  <span className="font-medium text-sm">简单配置</span>
                </div>
              </div>
            </div>

            <div className="relative p-4 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
              <div className="absolute -top-3 left-4 px-3 py-1 bg-blue-500 text-white text-xs font-medium rounded-full">
                IndexedDB
              </div>
              <div className="space-y-3 mt-2">
                <div className="flex justify-between items-center py-2 border-b border-blue-200 dark:border-blue-800">
                  <span className="text-sm text-muted-foreground">容量</span>
                  <span className="font-medium">无限制</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-blue-200 dark:border-blue-800">
                  <span className="text-sm text-muted-foreground">数据类型</span>
                  <span className="font-medium">任意类型</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-blue-200 dark:border-blue-800">
                  <span className="text-sm text-muted-foreground">API</span>
                  <span className="font-medium">异步</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">适用场景</span>
                  <span className="font-medium text-sm">大型数据</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
