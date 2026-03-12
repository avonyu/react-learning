import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTodoStore } from '@/stores/todoStore';
import {
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  ListTodo,
  Zap,
  Clock,
} from 'lucide-react';

export default function TodoPage() {
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const { todos, addTodo, toggleTodo, deleteTodo, updateTodo, clearCompleted } =
    useTodoStore();

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      addTodo(newTodo.trim());
      setNewTodo('');
    }
  };

  const handleStartEdit = (id: string, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const handleSaveEdit = () => {
    if (editingId && editText.trim()) {
      updateTodo(editingId, editText.trim());
      setEditingId(null);
      setEditText('');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.length - completedCount;

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl shadow-lg">
          <ListTodo className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Zustand Todo
          </h1>
          <p className="text-muted-foreground">轻量级状态管理 + 持久化存储</p>
        </div>
      </div>

      {/* 状态栏 */}
      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30 rounded-xl border border-purple-100 dark:border-purple-800">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          <span className="font-medium text-purple-900 dark:text-purple-100">
            状态管理
          </span>
        </div>
        <div className="h-4 w-px bg-purple-200 dark:bg-purple-700" />
        <div className="text-sm text-purple-700 dark:text-purple-300">Zustand</div>
        <div className="flex-1" />
        <div className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-purple-900 rounded-full border border-purple-200 dark:border-purple-700">
          <Check className="w-4 h-4 text-green-500" />
          <span className="text-sm font-medium text-purple-800 dark:text-purple-200">
            持久化
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* 左侧: 添加任务 + 统计 */}
        <div className="space-y-4 h-full">
          {/* 添加任务 */}
          <Card>
            <CardHeader className="border-b pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Plus className="w-4 h-4" />
                添加任务
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              <div className="flex gap-2">
                <Input
                  placeholder="输入新任务..."
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
                />
                <Button onClick={handleAddTodo} size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">按 Enter 快速添加</p>
            </CardContent>
          </Card>

          {/* 统计卡片 */}
          <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-0">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">总任务</p>
                  <p className="text-4xl font-bold mt-1">{todos.length}</p>
                </div>
                <ListTodo className="w-12 h-12 text-purple-200 opacity-50" />
              </div>
            </CardContent>
          </Card>

          {/* 详细统计 */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">任务统计</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950/30 rounded-lg">
                <span className="text-orange-700 dark:text-orange-300">进行中</span>
                <span className="text-xl font-bold text-orange-600">
                  {activeCount}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                <span className="text-green-700 dark:text-green-300">已完成</span>
                <span className="text-xl font-bold text-green-600">
                  {completedCount}
                </span>
              </div>
              {completedCount > 0 && (
                <Button
                  variant="outline"
                  className="w-full mt-2"
                  onClick={clearCompleted}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  清除已完成
                </Button>
              )}
            </CardContent>
          </Card>

          {/* 特性说明 */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Zap className="w-4 h-4 text-yellow-500" />
                Zustand 特性
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>极简 API 设计</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>TypeScript 支持</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>持久化中间件</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>无需 Provider</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 右侧: 任务列表 */}
        <div className="lg:col-span-3 h-full">
          <Card className="h-full flex flex-col">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <ListTodo className="w-5 h-5 text-indigo-500" />
                任务列表
              </CardTitle>
              <CardDescription>
                {todos.length === 0
                  ? '暂无任务，点击上方添加'
                  : `共 ${todos.length} 个任务`}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-auto">
              {todos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
                    <ListTodo className="w-10 h-10 opacity-30" />
                  </div>
                  <p className="text-lg font-medium">暂无任务</p>
                  <p className="text-sm">在上方添加你的第一个任务</p>
                </div>
              ) : (
                <div className="divide-y">
                  {todos
                    .slice()
                    .sort((a, b) => b.createdAt - a.createdAt)
                    .map((todo, index) => (
                      <div
                        key={todo.id}
                        className="group flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 flex items-center justify-center text-sm font-medium text-purple-600 dark:text-purple-400">
                          {index + 1}
                        </div>

                        {/* 复选框 */}
                        <button
                          onClick={() => toggleTodo(todo.id)}
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                            todo.completed
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-300 hover:border-green-500'
                          }`}
                        >
                          {todo.completed && (
                            <Check className="w-4 h-4 text-white" />
                          )}
                        </button>

                        {/* 文本 */}
                        {editingId === todo.id ? (
                          <div className="flex-1 flex gap-2">
                            <Input
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveEdit();
                                if (e.key === 'Escape') handleCancelEdit();
                              }}
                              autoFocus
                              className="flex-1"
                            />
                            <Button size="sm" onClick={handleSaveEdit}>
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={handleCancelEdit}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <>
                            <span
                              className={`flex-1 transition-all ${
                                todo.completed
                                  ? 'line-through text-muted-foreground'
                                  : ''
                              }`}
                            >
                              {todo.text}
                            </span>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {new Date(todo.createdAt).toLocaleDateString()}
                            </div>

                            {/* 操作按钮 */}
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  handleStartEdit(todo.id, todo.text)
                                }
                              >
                                <Edit3 className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-red-500 hover:text-red-600"
                                onClick={() => deleteTodo(todo.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
