'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Store,
  FileText,
  RefreshCw,
  AlertTriangle,
  Settings,
  Plane,
} from 'lucide-react'

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from '@/components/ui/sidebar'

const menuItems = [
  {
    title: '대시보드',
    url: '/',
    icon: LayoutDashboard,
  },
  {
    title: '매장 관리',
    url: '/stores',
    icon: Store,
  },
  {
    title: '매출 신고',
    url: '/sales',
    icon: FileText,
  },
  {
    title: '대사 관리',
    url: '/reconciliation',
    icon: RefreshCw,
  },
  {
    title: '이상 감지',
    url: '/anomalies',
    icon: AlertTriangle,
  },
  {
    title: '설정',
    url: '/settings',
    icon: Settings,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white">
            <Plane className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">인천공항시설관리공단</span>
            <span className="text-xs text-muted-foreground">POS 시스템</span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.url || 
                  (item.url !== '/' && pathname.startsWith(item.url))
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link href={item.url}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <p className="text-xs text-muted-foreground text-center">
          &copy; 인천공항시설관리공단 POS System
        </p>
      </SidebarFooter>
    </Sidebar>
  )
}
