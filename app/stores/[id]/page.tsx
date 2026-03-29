'use client'

import { use } from 'react'
import Link from 'next/link'
import { ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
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
  getStatusColor,
  getJudgmentBgColor,
  formatCurrency,
  formatDifference,
  getDifferenceColor,
} from '@/lib/data'

interface StoreDetailPageProps {
  params: Promise<{ id: string }>
}

export default function StoreDetailPage({ params }: StoreDetailPageProps) {
  const { id } = use(params)
  const store = stores.find((s) => s.id === id)

  if (!store) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <p className="text-muted-foreground">매장을 찾을 수 없습니다.</p>
        <Link href="/stores">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            매장 목록으로
          </Button>
        </Link>
      </div>
    )
  }

  const storeSalesReports = salesReports
    .filter((report) => report.storeId === id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10)

  const daysSinceLastPos = Math.floor(
    (new Date('2026-03-27').getTime() - new Date(store.lastPosReceived).getTime()) / (1000 * 60 * 60 * 24)
  )
  const posStatus = daysSinceLastPos >= store.posAlarmDays ? '미수신' : '정상'

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link href="/stores">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <p className="text-sm text-muted-foreground">매장 관리 &gt; 매장 목록 &gt;</p>
            <h1 className="text-2xl font-bold tracking-tight">{store.name}</h1>
          </div>
        </div>
      </div>

      {/* 기본 정보 */}
      <Card>
        <CardHeader>
          <CardTitle>기본 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">매장명</p>
              <p className="font-medium">{store.name}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">업종</p>
              <p className="font-medium">{store.businessType}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">위치</p>
              <p className="font-medium">{store.location}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">상태</p>
              <Badge variant="secondary" className={getStatusColor(store.status)}>
                {store.status}
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">사업자번호</p>
              <p className="font-medium">{store.businessNumber}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">대표자</p>
              <p className="font-medium">{store.owner}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 계약 정보 */}
      <Card>
        <CardHeader>
          <CardTitle>계약 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">계약형태</p>
              <p className="font-medium">
                {store.contractType}
                {store.contractType === '매출비' && store.contractRate && (
                  <span className="text-muted-foreground ml-1">(매출의 {store.contractRate}%)</span>
                )}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">계약기간</p>
              <p className="font-medium">{store.contractStart} ~ {store.contractEnd}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">월 최소보증금</p>
              <p className="font-medium">{formatCurrency(store.minimumGuarantee)}원</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* POS 정보 */}
      <Card>
        <CardHeader>
          <CardTitle>POS 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">POS 타입</p>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{store.posType}</Badge>
                <span className="text-sm text-muted-foreground">
                  ({store.posType === 'TYPE-A' ? '자동전송' : store.posType === 'TYPE-B' ? '일수동' : '월일괄'})
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">최종 수신일</p>
              <p className="font-medium">{store.lastPosReceived}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">수신 상태</p>
              <div className="flex items-center gap-2">
                {posStatus === '정상' ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 font-medium">정상</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    <span className="text-red-600 font-medium">미수신 ({daysSinceLastPos}일)</span>
                  </>
                )}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">미수신 알람 기준</p>
              <p className="font-medium">{store.posAlarmDays}일</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 매출 신고 이력 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>매출 신고 이력</CardTitle>
            <CardDescription>최근 30일</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>날짜</TableHead>
                  <TableHead className="text-right">매출신고</TableHead>
                  <TableHead className="text-right">VAN/PG합산</TableHead>
                  <TableHead className="text-right">차이</TableHead>
                  <TableHead>판정</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {storeSalesReports.map((report) => (
                  <TableRow 
                    key={report.id} 
                    className={`cursor-pointer hover:bg-muted/50 ${
                      report.judgment === '의심' ? 'bg-red-50/50' : ''
                    }`}
                  >
                    <TableCell>
                      <Link 
                        href={`/sales/${report.storeId}?date=${report.date}`}
                        className="hover:underline"
                      >
                        {report.date.slice(5)}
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
                    <TableCell>
                      <Badge variant="secondary" className={getJudgmentBgColor(report.judgment)}>
                        {report.judgment}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
                {storeSalesReports.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                      매출 신고 이력이 없습니다.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4">
            <Link href={`/sales?store=${store.id}`}>
              <Button variant="outline" size="sm" className="w-full">
                전체 신고 이력 보기
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* 하단 버튼 */}
      <div className="flex justify-start">
        <Link href="/stores">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            목록으로
          </Button>
        </Link>
      </div>
    </div>
  )
}
