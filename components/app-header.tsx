'use client'

import Link from 'next/link'
import { Bell, ChevronDown, User, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'

const notifications = [
  { id: 1, title: '클라우드식당 매출 급락 감지', time: '09:15', type: 'warning', storeId: 'S004' },
  { id: 2, title: '플라이트라운지 POS 미수신', time: '09:00', type: 'error', storeId: 'S006' },
  { id: 3, title: '스카이커피 신고 불일치 발생', time: '어제', type: 'warning', storeId: 'S001' },
]

export function AppHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-4" />
      
      <div className="flex-1" />
      
      <div className="flex items-center gap-2">
        {/* 알림 */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
              >
                3
              </Badge>
              <span className="sr-only">알림</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="space-y-2">
              <h4 className="font-medium text-sm">알림</h4>
              <div className="space-y-2">
                {notifications.map((notification) => (
                  <Link
                    key={notification.id}
                    href={`/sales/${notification.storeId}`}
                    className="flex items-start gap-3 rounded-lg p-2 hover:bg-muted cursor-pointer"
                  >
                    <div className={`mt-0.5 h-2 w-2 rounded-full ${
                      notification.type === 'error' ? 'bg-red-500' : 'bg-amber-500'
                    }`} />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm">{notification.title}</p>
                      <p className="text-xs text-muted-foreground">{notification.time}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <Button variant="outline" size="sm" className="w-full mt-2" asChild>
                <Link href="/anomalies">모든 알림 보기</Link>
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        {/* 사용자 메뉴 */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted">
                <User className="h-4 w-4" />
              </div>
              <span className="hidden sm:inline-block">관리자</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>프로필</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" />
              <span>로그아웃</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
