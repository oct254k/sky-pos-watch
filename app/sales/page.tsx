'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Download, ChevronLeft, ChevronRight, RotateCcw, Search } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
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
  salesReports,
  getJudgmentBgColor,
  formatCurrency,
  formatDifference,
  formatRate,
  getDifferenceColor,
  getPosTypeLabel,
  type JudgmentStatus,
  type POSType,
} from '@/lib/data'

const judgmentStatuses: ('전체' | JudgmentStatus)[] = ['전체', '정상', '의심', '검토중']
const posTypes: ('전체' | POSType)[] = ['전체', 'TYPE-A', 'TYPE-B', 'TYPE-C']
const businessTypes = ['전체', '카페', '서적', '편의점', '음식점', '잡화', '의류']

export default function SalesPage() {
  const [storeFilter, setStoreFilter] = useState('전체')
  const [judgmentFilter, setJudgmentFilter] = useState<'전체' | JudgmentStatus>('전체')
  const [businessTypeFilter, setBusinessTypeFilter] = useState('전체')
  const [posTypeFilter, setPosTypeFilter] = useState<'전체' | POSType>('전체')
  const [startDate, setStartDate] = useState('2026-03-01')
  const [endDate, setEndDate] = useState('2026-03-27')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 20

  const filteredReports = useMemo(() => {
    return salesReports.filter((report) => {
      const store = stores.find(s => s.id === report.storeId)
      
      const matchesStore = storeFilter === '전체' || report.storeId === storeFilter
      const matchesJudgment = judgmentFilter === '전체' || report.judgment === judgmentFilter
      const matchesBusinessType = businessTypeFilter === '전체' || store?.businessType === businessTypeFilter
      const matchesPosType = posTypeFilter === '전체' || store?.posType === posTypeFilter
      const matchesDateRange = report.date >= startDate && report.date <= endDate

      return matchesStore && matchesJudgment && matchesBusinessType && matchesPosType && matchesDateRange
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [storeFilter, judgmentFilter, businessTypeFilter, posTypeFilter, startDate, endDate])

  const totalPages = Math.ceil(filteredReports.length / pageSize)
  const paginatedReports = filteredReports.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const countByJudgment = {
    전체: filteredReports.length,
    의심: filteredReports.filter(r => r.judgment === '의심').length,
    검토중: filteredReports.filter(r => r.judgment === '검토중').length,
    정상: filteredReports.filter(r => r.judgment === '정상').length,
  }

  const resetFilters = () => {
    setStoreFilter('전체')
    setJudgmentFilter('전체')
    setBusinessTypeFilter('전체')
    setPosTypeFilter('전체')
    setStartDate('2026-03-01')
    setEndDate('2026-03-27')
    setCurrentPage(1)
  }

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">매출 신고 관리</h1>
          <p className="text-muted-foreground">신고 목록</p>
        </div>
      </div>

      {/* 필터 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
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
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select value={businessTypeFilter} onValueChange={(v) => { setBusinessTypeFilter(v); setCurrentPage(1) }}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="업종" />
                </SelectTrigger>
                <SelectContent>
                  {businessTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type === '전체' ? '업종 전체' : type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={posTypeFilter} onValueChange={(v) => { setPosTypeFilter(v as typeof posTypeFilter); setCurrentPage(1) }}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="POS타입" />
                </SelectTrigger>
                <SelectContent>
                  {posTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type === '전체' ? 'POS타입 전체' : getPosTypeLabel(type)}</SelectItem>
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
          정상 {countByJudgment.정상}건
        </Button>
      </div>

      {/* 테이블 */}
      <Card>
        <CardContent className="pt-6">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>날짜</TableHead>
                  <TableHead>매장명</TableHead>
                  <TableHead className="text-right">매출신고</TableHead>
                  <TableHead className="text-right">VAN/PG합산</TableHead>
                  <TableHead className="text-right">차이금액</TableHead>
                  <TableHead className="text-right">차이비율</TableHead>
                  <TableHead>판정</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedReports.map((report) => (
                  <TableRow 
                    key={report.id} 
                    className={`cursor-pointer hover:bg-muted/50 ${
                      report.judgment === '의심' ? 'bg-red-50/50 border-l-4 border-l-red-500' : ''
                    }`}
                  >
                    <TableCell>
                      <Link 
                        href={`/sales/${report.storeId}?date=${report.date}`}
                        className="hover:underline"
                      >
                        {report.date}
                      </Link>
                    </TableCell>
                    <TableCell className="font-medium">
                      <Link 
                        href={`/sales/${report.storeId}`}
                        className="hover:underline"
                      >
                        {report.storeName}
                      </Link>
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      {formatCurrency(report.reportedAmount)}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      {formatCurrency(report.vanPgAmount)}
                    </TableCell>
                    <TableCell className={`text-right font-mono ${getDifferenceColor(report.difference)}`}>
                      {formatDifference(report.difference)}
                    </TableCell>
                    <TableCell className={`text-right font-mono ${getDifferenceColor(report.differenceRate)}`}>
                      {formatRate(report.differenceRate)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getJudgmentBgColor(report.judgment)}>
                        {report.judgment}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
                {paginatedReports.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      검색 결과가 없습니다.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* 페이지네이션 */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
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
        </CardContent>
      </Card>
    </div>
  )
}
