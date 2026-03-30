'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ChevronLeft, ChevronRight, MapPin, Sun, Cloud, CloudRain, Wind, Plane } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ReferenceLine, ReferenceArea } from 'recharts'

import {
  stores,
  salesReports,
  externalData,
  generateChartData,
  getJudgmentBgColor,
  formatCurrency,
  formatDifference,
  formatRate,
  getDifferenceColor,
  type JudgmentStatus,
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
  passengers: {
    label: '탑승객 수',
    color: 'var(--chart-4)',
  },
}

const WeatherIcon = ({ weather }: { weather: string }) => {
  if (weather.includes('맑음')) return <Sun className="h-4 w-4 text-amber-500" />
  if (weather.includes('흐림')) return <Cloud className="h-4 w-4 text-zinc-500" />
  if (weather.includes('비')) return <CloudRain className="h-4 w-4 text-blue-500" />
  if (weather.includes('태풍')) return <Wind className="h-4 w-4 text-red-500" />
  return <Sun className="h-4 w-4 text-amber-500" />
}

interface SalesDetailPageProps {
  params: Promise<{ storeId: string }>
}

export default function SalesDetailPage({ params }: SalesDetailPageProps) {
  const { storeId } = use(params)
  const store = stores.find((s) => s.id === storeId)

  const [chartPeriod, setChartPeriod] = useState('1week')
  const [showPassengers, setShowPassengers] = useState(true)
  const [showWeather, setShowWeather] = useState(true)
  const [showFlights, setShowFlights] = useState(false)
  const [memo, setMemo] = useState('')
  const [newJudgment, setNewJudgment] = useState<JudgmentStatus>('검토중')
  const [judgmentReason, setJudgmentReason] = useState('')

  if (!store) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <p className="text-muted-foreground">매장을 찾을 수 없습니다.</p>
        <Link href="/sales">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            매출 신고 목록으로
          </Button>
        </Link>
      </div>
    )
  }

  const storeSalesReports = salesReports
    .filter((report) => report.storeId === storeId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const latestReport = storeSalesReports[0]
  const periodDays = chartPeriod === '1week' ? 7 : chartPeriod === '1month' ? 30 : 90
  const chartData = generateChartData(storeId, periodDays)

  // 급등/급락 구간 감지
  const anomalyPeriods = [
    { start: '03-26', end: '03-27', type: 'drop', data: externalData.find(d => d.date === '2026-03-27') },
    { start: '03-13', end: '03-14', type: 'drop', data: externalData.find(d => d.date === '2026-03-14') || externalData[5] },
  ]

  const storeIndex = stores.findIndex(s => s.id === storeId)
  const prevStore = storeIndex > 0 ? stores[storeIndex - 1] : null
  const nextStore = storeIndex < stores.length - 1 ? stores[storeIndex + 1] : null

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link href="/sales">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <p className="text-sm text-muted-foreground">매출 신고 관리 &gt; {store.name} &gt;</p>
            <h1 className="text-2xl font-bold tracking-tight">{latestReport?.date || '2026-03-27'} 상세</h1>
          </div>
        </div>
      </div>

      {/* 매장 정보 헤더 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">매장:</span>
              <span className="font-medium">{store.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">업종:</span>
              <span className="font-medium">{store.businessType}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">POS:</span>
              <Badge variant="outline">{store.posType}</Badge>
              <span className="text-sm text-muted-foreground">
                ({store.posType === 'TYPE-A' ? '자동전송' : store.posType === 'TYPE-B' ? '일수동' : '월일괄'})
              </span>
            </div>
            {latestReport && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">판정:</span>
                <Badge variant="secondary" className={getJudgmentBgColor(latestReport.judgment)}>
                  {latestReport.judgment}
                </Badge>
              </div>
            )}
          </div>

          {/* 담당자 메모 */}
          <div className="mt-4">
            <Label htmlFor="memo" className="text-sm text-muted-foreground">담당자 메모</Label>
            <Textarea
              id="memo"
              placeholder="메모를 입력하세요..."
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              className="mt-1"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* 3개 레이어 비교 테이블 */}
      <Card>
        <CardHeader>
          <CardTitle>3개 레이어 비교 (일별)</CardTitle>
          <CardDescription>매출 신고 vs VAN/PG 합산 vs POS 마감</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>날짜</TableHead>
                  <TableHead className="text-right">매출신고</TableHead>
                  <TableHead className="text-right">VAN/PG합산</TableHead>
                  <TableHead className="text-right">POS마감</TableHead>
                  <TableHead className="text-right">차이(신고 vs VAN/PG)</TableHead>
                  <TableHead>판정</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {storeSalesReports.map((report) => (
                  <TableRow 
                    key={report.id} 
                    className={report.judgment === '의심' ? 'bg-red-50/50 border-l-4 border-l-red-500' : ''}
                  >
                    <TableCell>{report.date.slice(5)}</TableCell>
                    <TableCell className="text-right font-mono">
                      {formatCurrency(report.reportedAmount)}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      {formatCurrency(report.vanPgAmount)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-muted-foreground">
                      {report.posAmount ? formatCurrency(report.posAmount) : '(미수신)'}
                    </TableCell>
                    <TableCell className={`text-right font-mono ${getDifferenceColor(report.difference)}`}>
                      {formatDifference(report.difference)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getJudgmentBgColor(report.judgment)}>
                        {report.judgment}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {store.posType === 'TYPE-C' && (
            <p className="mt-3 text-sm text-muted-foreground">
              * TYPE-C: POS 데이터는 월말 일괄 수신, 현재 미수신 정상
            </p>
          )}
        </CardContent>
      </Card>

      {/* 기간별 매출 그래프 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>기간별 매출 그래프</CardTitle>
            <CardDescription>매출 신고 · VAN/PG · POS 마감 3개 레이어 비교 (급등/급락 구간 하이라이트)</CardDescription>
          </div>
          <ToggleGroup type="single" value={chartPeriod} onValueChange={(v) => v && setChartPeriod(v)} size="sm">
            <ToggleGroupItem value="1week">1주</ToggleGroupItem>
            <ToggleGroupItem value="1month">1개월</ToggleGroupItem>
            <ToggleGroupItem value="3months">3개월</ToggleGroupItem>
          </ToggleGroup>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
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
              {/* 급등/급락 구간 하이라이트 */}
              <ReferenceArea x1="3/26" x2="3/27" fill="rgba(239, 68, 68, 0.1)" />
              <Line 
                type="monotone" 
                dataKey="vanPgAmount" 
                stroke="var(--color-vanPgAmount)" 
                strokeWidth={2}
                dot={false}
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
                dataKey="posAmount"
                stroke="var(--color-posAmount)"
                strokeWidth={2}
                strokeDasharray="3 3"
                dot={false}
                connectNulls={false}
              />
            </LineChart>
          </ChartContainer>

          {/* 외부 데이터 오버레이 체크박스 */}
          <div className="flex items-center gap-6 mt-4 pt-4 border-t">
            <span className="text-sm text-muted-foreground">외부 데이터 오버레이:</span>
            <div className="flex items-center gap-2">
              <Checkbox 
                id="passengers" 
                checked={showPassengers} 
                onCheckedChange={(c) => setShowPassengers(!!c)} 
              />
              <Label htmlFor="passengers" className="text-sm">탑승객수</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox 
                id="weather" 
                checked={showWeather} 
                onCheckedChange={(c) => setShowWeather(!!c)} 
              />
              <Label htmlFor="weather" className="text-sm">날씨</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox 
                id="flights" 
                checked={showFlights} 
                onCheckedChange={(c) => setShowFlights(!!c)} 
              />
              <Label htmlFor="flights" className="text-sm">항공편수</Label>
            </div>
          </div>

          {/* 범례 */}
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-6 border-t-2 border-dashed border-chart-1" />
              <span className="text-muted-foreground">매출 신고</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-6 bg-chart-2" />
              <span className="text-muted-foreground">VAN/PG 합산</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-6 bg-chart-3 opacity-60" />
              <span className="text-muted-foreground">POS 마감 ({store.posType === 'TYPE-A' ? '자동전송' : store.posType === 'TYPE-B' ? '일수동' : '월일괄'})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-6 bg-red-100 rounded" />
              <span className="text-muted-foreground">급등/급락 구간</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 급등/급락 구간 상세 */}
      <Card>
        <CardHeader>
          <CardTitle>급등/급락 구간 상세</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* 구간 1: 외부 요인 없음 */}
          <div className="rounded-lg border p-4 bg-red-50/50">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-4 w-4 text-red-500" />
              <span className="font-medium">03-26 ~ 03-27 매출 급락 구간</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">탑승객 변화:</span>
                <span className="font-medium text-blue-600">+8%</span>
                <span className="text-muted-foreground">(국제선 12,340명)</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">날씨:</span>
                <Sun className="h-4 w-4 text-amber-500" />
                <span className="font-medium">맑음 (정상)</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">결항:</span>
                <span className="font-medium">0편</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">특이사항:</span>
                <span className="font-medium">없음</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-red-200">
              <div className="flex items-center gap-2 text-red-600">
                <span className="text-lg">→</span>
                <span className="font-medium">외부 요인 없이 매출 급락 - 의심</span>
              </div>
            </div>
          </div>

          {/* 구간 2: 외부 요인 있음 */}
          <div className="rounded-lg border p-4 bg-emerald-50/50">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-4 w-4 text-emerald-500" />
              <span className="font-medium">03-13 ~ 03-14 매출 급락 구간</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">탑승객 변화:</span>
                <span className="font-medium text-red-600">-42%</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">날씨:</span>
                <Wind className="h-4 w-4 text-red-500" />
                <span className="font-medium">태풍</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">결항:</span>
                <span className="font-medium text-red-600">38편</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-emerald-200">
              <div className="flex items-center gap-2 text-emerald-600">
                <span className="text-lg">→</span>
                <span className="font-medium">외부 요인으로 매출 급락 설명 가능 - 정상</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 판정 결과 */}
      <Card>
        <CardHeader>
          <CardTitle>판정 결과</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {latestReport && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">현재 판정</Label>
                  <Badge variant="secondary" className={`${getJudgmentBgColor(latestReport.judgment)} text-base py-1 px-3`}>
                    {latestReport.judgment}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">판정 사유</Label>
                  <p className="text-sm">
                    {latestReport.judgmentReason || '신고금액이 VAN/PG 대비 허용 범위 내'}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="newJudgment">판정 변경</Label>
                    <Select value={newJudgment} onValueChange={(v) => setNewJudgment(v as JudgmentStatus)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="정상">정상</SelectItem>
                        <SelectItem value="검토중">검토중</SelectItem>
                        <SelectItem value="의심">의심</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="reason">사유</Label>
                    <div className="flex gap-2">
                      <Input
                        id="reason"
                        placeholder="판정 변경 사유를 입력하세요"
                        value={judgmentReason}
                        onChange={(e) => setJudgmentReason(e.target.value)}
                      />
                      <Button>저장</Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* 하단 네비게이션 */}
      <div className="flex items-center justify-between">
        <Link href="/sales">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            목록으로
          </Button>
        </Link>
        <div className="flex gap-2">
          {prevStore && (
            <Link href={`/sales/${prevStore.id}`}>
              <Button variant="outline">
                <ChevronLeft className="mr-2 h-4 w-4" />
                이전 매장
              </Button>
            </Link>
          )}
          {nextStore && (
            <Link href={`/sales/${nextStore.id}`}>
              <Button variant="outline">
                다음 매장
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

// Input component used inline
function Input({ id, placeholder, value, onChange, className }: {
  id?: string
  placeholder?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  className?: string
}) {
  return (
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className || ''}`}
    />
  )
}
