'use client'

import Link from 'next/link'
import { ArrowUpRight, ArrowDownRight, Minus, TrendingUp, TrendingDown, AlertCircle, WifiOff } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useState } from 'react'

import {
  anomalies,
  getDashboardSummary,
  generateChartData,
  getJudgmentBgColor,
  formatCurrency,
} from '@/lib/data'

const chartConfig: ChartConfig = {
  reportedAmount: {
    label: '매출 신고',
    color: 'var(--chart-1)',
  },
  vanPgAmount: {
    label: 'VAN/PG 합산',
    color: 'var(--chart-2)',
  },
  posAmount: {
    label: 'POS 마감',
    color: 'var(--chart-3)',
  },
}

const anomalyTypeData = [
  { type: '매출급등', count: 3, fill: 'var(--chart-1)' },
  { type: '매출급락', count: 5, fill: 'var(--chart-2)' },
  { type: '신고불일치', count: 8, fill: 'var(--chart-3)' },
  { type: 'POS미수신', count: 2, fill: 'var(--chart-4)' },
]

const anomalyChartConfig: ChartConfig = {
  count: {
    label: '건수',
  },
}

export default function DashboardPage() {
  const [chartPeriod, setChartPeriod] = useState('1week')
  const summary = getDashboardSummary()
  
  const periodDays = chartPeriod === '1week' ? 7 : chartPeriod === '1month' ? 30 : 90
  const chartData = generateChartData(undefined, periodDays)
  
  const recentAnomalies = anomalies.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">대시보드</h1>
          <p className="text-muted-foreground">기준일: 2026-03-27</p>
        </div>
      </div>

      {/* 요약 카드 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/anomalies?status=의심">
          <Card className="cursor-pointer transition-shadow hover:shadow-md border-l-4 border-l-red-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">의심 매장</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{summary.suspiciousCount}건</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {summary.suspiciousChange > 0 ? (
                  <>
                    <ArrowUpRight className="h-3 w-3 text-red-500" />
                    <span className="text-red-500">+{summary.suspiciousChange}</span>
                  </>
                ) : summary.suspiciousChange < 0 ? (
                  <>
                    <ArrowDownRight className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-500">{summary.suspiciousChange}</span>
                  </>
                ) : (
                  <>
                    <Minus className="h-3 w-3" />
                    <span>0</span>
                  </>
                )}
                <span className="ml-1">전일 대비</span>
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/anomalies?status=검토중">
          <Card className="cursor-pointer transition-shadow hover:shadow-md border-l-4 border-l-amber-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">검토중</CardTitle>
              <TrendingDown className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{summary.reviewCount}건</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {summary.reviewChange > 0 ? (
                  <>
                    <ArrowUpRight className="h-3 w-3 text-red-500" />
                    <span className="text-red-500">+{summary.reviewChange}</span>
                  </>
                ) : summary.reviewChange < 0 ? (
                  <>
                    <ArrowDownRight className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-500">{summary.reviewChange}</span>
                  </>
                ) : (
                  <>
                    <Minus className="h-3 w-3" />
                    <span>0</span>
                  </>
                )}
                <span className="ml-1">전일 대비</span>
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/reconciliation">
          <Card className="cursor-pointer transition-shadow hover:shadow-md border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">미대사 건</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{summary.unreconciledCount}건</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {summary.unreconciledChange > 0 ? (
                  <>
                    <ArrowUpRight className="h-3 w-3 text-red-500" />
                    <span className="text-red-500">+{summary.unreconciledChange}</span>
                  </>
                ) : summary.unreconciledChange < 0 ? (
                  <>
                    <ArrowDownRight className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-500">{summary.unreconciledChange}</span>
                  </>
                ) : (
                  <>
                    <Minus className="h-3 w-3" />
                    <span>0</span>
                  </>
                )}
                <span className="ml-1">전일 대비</span>
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/reconciliation?tab=pos-alarm">
          <Card className="cursor-pointer transition-shadow hover:shadow-md border-l-4 border-l-zinc-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">POS 미수신</CardTitle>
              <WifiOff className="h-4 w-4 text-zinc-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{summary.posNotReceivedCount}건</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {summary.posNotReceivedChange > 0 ? (
                  <>
                    <ArrowUpRight className="h-3 w-3 text-red-500" />
                    <span className="text-red-500">+{summary.posNotReceivedChange}</span>
                  </>
                ) : summary.posNotReceivedChange < 0 ? (
                  <>
                    <ArrowDownRight className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-500">{summary.posNotReceivedChange}</span>
                  </>
                ) : (
                  <>
                    <Minus className="h-3 w-3" />
                    <span>0</span>
                  </>
                )}
                <span className="ml-1">전일 대비</span>
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* 의심 매장 알람 목록 + 전체 매장 매출 추이 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>의심 매장 알람 목록</CardTitle>
            <CardDescription>최근 7일간 감지된 이상 건</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>매장명</TableHead>
                  <TableHead>유형</TableHead>
                  <TableHead>감지일</TableHead>
                  <TableHead>상태</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentAnomalies.map((anomaly) => (
                  <TableRow key={anomaly.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">
                      <Link href={`/sales/${anomaly.storeId}`} className="hover:underline">
                        {anomaly.storeName}
                      </Link>
                    </TableCell>
                    <TableCell>{anomaly.type}</TableCell>
                    <TableCell>{anomaly.detectedAt.split(' ')[0].slice(5)}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getJudgmentBgColor(anomaly.status)}>
                        {anomaly.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-4">
              <Link href="/anomalies">
                <Button variant="outline" size="sm" className="w-full">
                  전체보기
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>전체 매장 매출 추이</CardTitle>
              <CardDescription>3개 레이어 비교 차트</CardDescription>
            </div>
            <ToggleGroup type="single" value={chartPeriod} onValueChange={(v) => v && setChartPeriod(v)} size="sm">
              <ToggleGroupItem value="1week">1주</ToggleGroupItem>
              <ToggleGroupItem value="1month">1개월</ToggleGroupItem>
              <ToggleGroupItem value="3months">3개월</ToggleGroupItem>
            </ToggleGroup>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="displayDate" 
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip 
                  content={<ChartTooltipContent formatter={(value) => formatCurrency(Number(value))} />} 
                />
                <Line 
                  type="monotone" 
                  dataKey="reportedAmount" 
                  stroke="var(--color-reportedAmount)" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="vanPgAmount" 
                  stroke="var(--color-vanPgAmount)" 
                  strokeWidth={2}
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="posAmount" 
                  stroke="var(--color-posAmount)" 
                  strokeWidth={1}
                  dot={false}
                  strokeOpacity={0.5}
                />
              </LineChart>
            </ChartContainer>
            <div className="flex items-center justify-center gap-4 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-0.5 w-4 bg-chart-1" style={{ borderStyle: 'dashed' }} />
                <span className="text-muted-foreground">매출 신고</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-0.5 w-4 bg-chart-2" />
                <span className="text-muted-foreground">VAN/PG 합산</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-0.5 w-4 bg-chart-3 opacity-50" />
                <span className="text-muted-foreground">POS 마감</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 이상 감지 현황 */}
      <Card>
        <CardHeader>
          <CardTitle>이상 감지 현황</CardTitle>
          <CardDescription>오늘 / 이번 주 유형별 현황</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-medium mb-4">유형별</h4>
              <ChartContainer config={anomalyChartConfig} className="h-[150px] w-full">
                <BarChart data={anomalyTypeData} layout="vertical" margin={{ left: 80 }}>
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="type" 
                    type="category" 
                    tickLine={false} 
                    axisLine={false}
                    tick={{ fontSize: 12 }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" radius={4} />
                </BarChart>
              </ChartContainer>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-4">판정별</h4>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-red-50">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <span className="font-medium">의심</span>
                  </div>
                  <span className="font-bold text-red-600">{summary.suspiciousCount}건</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-amber-500" />
                    <span className="font-medium">검토중</span>
                  </div>
                  <span className="font-bold text-amber-600">{summary.reviewCount}건</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-emerald-500" />
                    <span className="font-medium">정상(해소)</span>
                  </div>
                  <span className="font-bold text-emerald-600">5건</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
