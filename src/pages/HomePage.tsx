import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center text-foreground">
          欢迎来到 React 学习项目
        </h1>

        <Card>
          <CardHeader>
            <CardTitle>项目简介</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              这是一个用于学习 React 各种功能的示例项目。通过左侧导航栏可以切换到不同的示例页面。
            </p>
            <p className="text-muted-foreground">
              当前已包含的示例：
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>localStorage 数据持久化示例</li>
              <li>IndexedDB 本地数据库示例</li>
              <li>React Context 状态管理示例</li>
              <li>Zustand 状态管理示例</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>快速开始</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              点击左侧导航栏查看不同的示例页面。
            </p>
            <div className="flex gap-4 flex-wrap">
              <Button asChild>
                <Link to="/localStorage">localStorage 示例</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/indexedDB">IndexedDB 示例</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/context">Context 示例</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/todo">Zustand Todo</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
