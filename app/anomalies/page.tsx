'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Download, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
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
  stores,
  anomalies,
  getJudgmentBgColor,
  formatCurrency,
  formatDifference,
  formatRate,
  getDifferenceColor,
  type JudgmentStatus,
  type AnomalyType,
} from '@/lib/data'

const judgmentStatuses: ('전체' | JudgmentStatus)[] = ['전체', '정상', '의심', '검토중']
const anomalyTypes: ('전체' | AnomalyType)[] = ['전체', '매출급등', '매출급락', '신고불일치', 'POS미수신']

// 매장별 이상 이력 요약
function getStoreAnomalySummary() {
  const summary: Record<string, {
    storeId: string
    storeName: string
    totalCount: number
    suspiciousCount: number
    reviewCount: number
    consecutiveCount: number
    lastDetected: string
  }> = {}

  anomalies.forEach(anomaly => {
    if (!summary[anomaly.storeId]) {
      summary[anomaly.storeId] = {
        storeId: anomaly.storeId,
        storeName: anomaly.storeName,
        totalCount: 0,
        suspiciousCount: 0,
        reviewCount: 0,
        consecutiveCount: 0,
        lastDetected: anomaly.detectedAt.split(' ')[0],
      }
    }
    summary[anomaly.storeId].totalCount++
    if (anomaly.status === '의심') summary[anomaly.storeId].suspiciousCount++
    if (anomaly.status === '검토중') summary[anomaly.storeId].reviewCount++
  })

  // 연속 이상 횟수 계산 (간단히 의심 + 검토중 합산)
  Object.values(summary).forEach(s => {
    s.consecutiveCount = Math.min(3, s.suspiciousCount + s.reviewCount)
  })

  return Object.values(summary).sort((a, b) => b.totalCount - a.totalCount)
}

export default function AnomaliesPage() {
  const [startDate, setStartDate] = useState('2026-03-01')
  const [endDate, setEndDate] = useState('2026-03-27')
  const [storeFilter, setStoreFilter] = useState('전체')
  const [typeFilter, setTypeFilter] = useState<'전체' | AnomalyType>('전체')
  const [judgmentFilter, setJudgmentFilter] = useState<'전체' | JudgmentStatus>('전체')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  const filteredAnomalies = useMemo(() => {
    return anomalies.filter((anomaly) => {
      const anomalyDate = anomaly.detectedAt.split(' ')[0]
      const matchesStore = storeFilter === '전체' || anomaly.storeId === storeFilter
      const matchesType = typeFilter === '전체' || anomaly.type === typeFilter
      const matchesJudgment = judgmentFilter === '전체' || anomaly.status === judgmentFilter
      const matchesDateRange = anomalyDate >= startDate && anomalyDate <= endDate

      return matchesStore && matchesType && matchesJudgment && matchesDateRange
    }).sort((a, b) => new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime())
  }, [storeFilter, typeFilter, judgmentFilter, startDate, endDate])

  const totalPages = Math.ceil(filteredAnomalies.length / pageSize)
  const paginatedAnomalies = filteredAnomalies.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const countByJudgment = {
    전체: filteredAnomalies.length,
    의심: filteredAnomalies.filter(a => a.status === '의심').length,
    검토중: filteredAnomalies.filter(a => a.status === '검토중').length,
    정상: filteredAnomalies.filter(a => a.status === '정상').length,
  }

  const storeSummary = getStoreAnomalySummary()

  const resetFilters = () => {
    setStoreFilter('전체')
    setTypeFilter('전체')
    setJudgmentFilter('전체')
    setStartDate('2026-03-01')
    setEndDate('2026-03-27')
    setCurrentPage(1)
  }

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">이상 감지</h1>
          <p className="text-muted-foreground">감지 결과 목록</p>
        </div>
      </div>

      {/* 필터 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2">
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => { setStartDate(e.target.value); setCurrentPage(1) }}
                  className="w-[150px]"
                />
                <span className="text-muted-foreground">~</span>
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => { setEndDate(e.target.value); setCurrentPage(1) }}
                  className="w-[150px]"
                />
              </div>

              <Select value={storeFilter} onValueChange={(v) => { setStoreFilter(v); setCurrentPage(1) }}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="매장" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="전체">매장 전체</SelectItem>
                  {stores.filter(s => s.status === '운영').map((store) => (
                    <SelectItem key={store.id} value={store.id}>{store.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select value={typeFilter} onValueChange={(v) => { setTypeFilter(v as typeof typeFilter); setCurrentPage(1) }}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="유형" />
                </SelectTrigger>
                <SelectContent>
                  {anomalyTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type === '전체' ? '유형 전체' : type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={judgmentFilter} onValueChange={(v) => { setJudgmentFilter(v as typeof judgmentFilter); setCurrentPage(1) }}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="판정" />
                </SelectTrigger>
                <SelectContent>
                  {judgmentStatuses.map((status) => (
                    <SelectItem key={status} value={status}>{status === '전체' ? '판정 전체' : status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button variant="outline" size="sm" onClick={resetFilters}>
                <RotateCcw className="mr-2 h-4 w-4" />
                초기화
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 판정별 카운트 */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={judgmentFilter === '전체' ? 'default' : 'outline'}
          size="sm"
          onClick={() => { setJudgmentFilter('전체'); setCurrentPage(1) }}
        >
          전체 {countByJudgment.전체}건
        </Button>
        <Button
          variant={judgmentFilter === '의심' ? 'default' : 'outline'}
          size="sm"
          onClick={() => { setJudgmentFilter('의심'); setCurrentPage(1) }}
          className={judgmentFilter !== '의심' ? 'text-red-600 border-red-200 hover:bg-red-50' : ''}
        >
          의심 {countByJudgment.의심}건
        </Button>
        <Button
          variant={judgmentFilter === '검토중' ? 'default' : 'outline'}
          size="sm"
          onClick={() => { setJudgmentFilter('검토중'); setCurrentPage(1) }}
          className={judgmentFilter !== '검토중' ? 'text-amber-600 border-amber-200 hover:bg-amber-50' : ''}
        >
          검토중 {countByJudgment.검토중}건
        </Button>
        <Button
          variant={judgmentFilter === '정상' ? 'default' : 'outline'}
          size="sm"
          onClick={() => { setJudgmentFilter('정상'); setCurrentPage(1) }}
          className={judgmentFilter !== '정상' ? 'text-emerald-600 border-emerald-200 hover:bg-emerald-50' : ''}
        >
          정상(해소) {countByJudgment.정상}건
        </Button>
      </div>

      {/* 감지 결과 테이블 */}
      <Card>
        <CardContent className="pt-6">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>감지일시</TableHead>
                  <TableHead>매장명</TableHead>
                  <TableHead>유형</TableHead>
                  <TableHead className="text-right">차이금액</TableHead>
                  <TableHead className="text-right">차이비율</TableHead>
                  <TableHead>판정상태</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedAnomalies.map((anomaly) => (
                  <TableRow 
                    key={anomaly.id} 
                    className={`cursor-pointer hover:bg-muted/50 ${
                      anomaly.status === '의심' ? 'bg-red-50/50 border-l-4 border-l-red-500' : ''
                    }`}
                  >
                    <TableCell>
                      <Link 
                        href={`/sales/${anomaly.storeId}`}
                        className="hover:underline"
                      >
                        {anomaly.detectedAt}
                      </Link>
                    </TableCell>
                    <TableCell className="font-medium">
                      <Link 
                        href={`/sales/${anomaly.storeId}`}
                        className="hover:underline"
                      >
                        {anomaly.storeName}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{anomaly.type}</Badge>
                    </TableCell>
                    <TableCell className={`text-right font-mono ${getDifferenceColor(anomaly.difference)}`}>
                      {anomaly.type === 'POS미수신' ? '—' : formatDifference(anomaly.difference)}
                    </TableCell>
                    <TableCell className={`text-right font-mono ${getDifferenceColor(anomaly.differenceRate)}`}>
                      {anomaly.type === 'POS미수신' ? '—' : formatRate(anomaly.differenceRate)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getJudgmentBgColor(anomaly.status)}>
                        {anomaly.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
                {paginatedAnomalies.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      검색 결과가 없습니다.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* 매장별 이상 이력 요약 */}
      <Card>
        <CardHeader>
          <CardTitle>매장별 이상 이력 요약</CardTitle>
          <CardDescription>감지 건수 기준 상위 매장</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>매장명</TableHead>
                  <TableHead className="text-right">총 감지</TableHead>
                  <TableHead className="text-right">의심</TableHead>
                  <TableHead className="text-right">검토중</TableHead>
                  <TableHead className="text-right">연속이상</TableHead>
                  <TableHead>최근감지</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {storeSummary.slice(0, 5).map((summary) => (
                  <TableRow 
                    key={summary.storeId} 
                    className={summary.consecutiveCount >= 3 ? 'bg-red-50/50' : ''}
                  >
                    <TableCell className="font-medium">
                      <Link href={`/stores/${summary.storeId}`} className="hover:underline">
                        {summary.storeName}
                      </Link>
                    </TableCell>
                    <TableCell className="text-right font-mono">{summary.totalCount}</TableCell>
                    <TableCell className="text-right font-mono text-red-600">{summary.suspiciousCount}</TableCell>
                    <TableCell className="text-right font-mono text-amber-600">{summary.reviewCount}</TableCell>
                    <TableCell className={`text-right font-mono ${summary.consecutiveCount >= 3 ? 'text-red-600 font-bold' : ''}`}>
                      {summary.consecutiveCount}회
                    </TableCell>
                    <TableCell>{summary.lastDetected}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* 페이지네이션 + 다운로드 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          {Array.from({ length: Math.min(3, totalPages) }, (_, i) => {
            const page = i + 1
            return (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                size="icon"
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            )
          })}
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          엑셀 다운로드
        </Button>
      </div>
    </div>
  )
}
