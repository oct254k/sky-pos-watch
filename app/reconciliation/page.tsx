'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Download, CheckCircle, AlertTriangle, Clock, WifiOff } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
  reconciliations,
  getReconciliationStatusColor,
  getPosTypeLabel,
  formatCurrency,
  formatDifference,
  type ReconciliationStatus,
} from '@/lib/data'

const StatusIcon = ({ status }: { status: ReconciliationStatus }) => {
  switch (status) {
    case '완료':
      return <CheckCircle className="h-4 w-4 text-emerald-500" />
    case '오차':
      return <AlertTriangle className="h-4 w-4 text-amber-500" />
    case '미수신':
      return <WifiOff className="h-4 w-4 text-muted-foreground" />
  }
}

export default function ReconciliationPage() {
  const [selectedDate, setSelectedDate] = useState('2026-03-27')
  const [activeTab, setActiveTab] = useState('type-ab')
  const [statusFilter, setStatusFilter] = useState<'전체' | ReconciliationStatus>('전체')

  const typeABReconciliations = useMemo(() => {
    return reconciliations
      .filter(r => (r.posType === 'TYPE-A' || r.posType === 'TYPE-B') && r.date === selectedDate)
      .filter(r => statusFilter === '전체' || r.status === statusFilter)
  }, [statusFilter, selectedDate])

  const typeCReconciliations = useMemo(() => {
    return reconciliations.filter(r => r.posType === 'TYPE-C' && r.date === selectedDate)
  }, [selectedDate])

  const posAlarmStores = useMemo(() => {
    return stores.filter(s => {
      const daysSince = Math.floor((new Date('2026-03-27').getTime() - new Date(s.lastPosReceived).getTime()) / (1000 * 60 * 60 * 24))
      return daysSince >= s.posAlarmDays && s.status === '운영'
    })
  }, [])

  const exceptionCases = useMemo(() => {
    return reconciliations.filter(r => r.status === '오차').sort((a, b) => b.date.localeCompare(a.date))
  }, [])

  const countByStatus = {
    전체: typeABReconciliations.length + (statusFilter === '전체' ? 0 : 0),
    완료: typeABReconciliations.filter(r => r.status === '완료').length,
    오차: typeABReconciliations.filter(r => r.status === '오차').length,
    미수신: typeABReconciliations.filter(r => r.status === '미수신').length,
  }

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">대사 관리</h1>
          <p className="text-muted-foreground">대사 처리 현황</p>
        </div>
      </div>

      {/* 탭 */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-none lg:flex">
          <TabsTrigger value="type-ab">TYPE-A/B 일단위</TabsTrigger>
          <TabsTrigger value="type-c">TYPE-C 월단위</TabsTrigger>
          <TabsTrigger value="pos-alarm">
            POS 미수신
            {posAlarmStores.length > 0 && (
              <Badge variant="destructive" className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                {posAlarmStores.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="exceptions">예외 처리</TabsTrigger>
        </TabsList>

        {/* TYPE-A/B 일 단위 대사 현황 */}
        <TabsContent value="type-ab" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>TYPE-A/B 일 단위 대사 현황</CardTitle>
                  <CardDescription>VAN/PG vs POS 대사 결과</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">기준일:</span>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-[160px]"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* 상태별 카운트 */}
              <div className="flex flex-wrap gap-2 mb-4">
                <Button
                  variant={statusFilter === '전체' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('전체')}
                >
                  전체 {typeABReconciliations.length}건
                </Button>
                <Button
                  variant={statusFilter === '완료' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('완료')}
                  className={statusFilter !== '완료' ? 'text-emerald-600 border-emerald-200 hover:bg-emerald-50' : ''}
                >
                  <CheckCircle className="mr-1 h-4 w-4" />
                  대사완료 {countByStatus.완료}건
                </Button>
                <Button
                  variant={statusFilter === '오차' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('오차')}
                  className={statusFilter !== '오차' ? 'text-amber-600 border-amber-200 hover:bg-amber-50' : ''}
                >
                  <AlertTriangle className="mr-1 h-4 w-4" />
                  오차발생 {countByStatus.오차}건
                </Button>
                <Button
                  variant={statusFilter === '미수신' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('미수신')}
                  className={statusFilter !== '미수신' ? 'text-muted-foreground border-muted hover:bg-muted' : ''}
                >
                  <Clock className="mr-1 h-4 w-4" />
                  미대사 {countByStatus.미수신}건
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>매장명</TableHead>
                      <TableHead>POS타입</TableHead>
                      <TableHead className="text-right">VAN/PG합산</TableHead>
                      <TableHead className="text-right">POS마감</TableHead>
                      <TableHead className="text-right">차이</TableHead>
                      <TableHead>상태</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {typeABReconciliations.map((rec, index) => (
                      <TableRow key={index} className="hover:bg-muted/50">
                        <TableCell className="font-medium">
                          <Link href={`/stores/${rec.storeId}`} className="hover:underline">
                            {rec.storeName}
                          </Link>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{getPosTypeLabel(rec.posType)}</Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {formatCurrency(rec.vanPgAmount)}
                        </TableCell>
                        <TableCell className="text-right font-mono text-muted-foreground">
                          {rec.posAmount ? formatCurrency(rec.posAmount) : '(미수신)'}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {rec.difference !== null ? formatDifference(rec.difference) : '—'}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <StatusIcon status={rec.status} />
                            <span className={getReconciliationStatusColor(rec.status)}>
                              {rec.status}
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* 미대사 건 상세 */}
          {exceptionCases.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>미대사 건 상세 (오차 발생)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>매장명</TableHead>
                        <TableHead>날짜</TableHead>
                        <TableHead className="text-right">VAN/PG</TableHead>
                        <TableHead className="text-right">POS마감</TableHead>
                        <TableHead className="text-right">차이</TableHead>
                        <TableHead>사유</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {exceptionCases.map((rec, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{rec.storeName}</TableCell>
                          <TableCell>{rec.date.slice(5)}</TableCell>
                          <TableCell className="text-right font-mono">
                            {formatCurrency(rec.vanPgAmount)}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {rec.posAmount ? formatCurrency(rec.posAmount) : '—'}
                          </TableCell>
                          <TableCell className="text-right font-mono text-amber-600">
                            {rec.difference !== null ? formatDifference(rec.difference) : '—'}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {rec.reason || '사유 미입력'}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* TYPE-C 월 단위 대사 현황 */}
        <TabsContent value="type-c" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>TYPE-C 월 단위 대사 현황</CardTitle>
              <CardDescription>월별 VAN/PG vs POS 대사 결과 (월말 일괄 처리)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>매장명</TableHead>
                      <TableHead>POS타입</TableHead>
                      <TableHead className="text-right">VAN/PG합산</TableHead>
                      <TableHead className="text-right">POS마감</TableHead>
                      <TableHead className="text-right">차이</TableHead>
                      <TableHead>상태</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {typeCReconciliations.map((rec, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          <Link href={`/stores/${rec.storeId}`} className="hover:underline">
                            {rec.storeName}
                          </Link>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{getPosTypeLabel(rec.posType)}</Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {formatCurrency(rec.vanPgAmount)}
                        </TableCell>
                        <TableCell className="text-right font-mono text-muted-foreground">
                          {rec.posAmount ? formatCurrency(rec.posAmount) : '(월말 수신 예정)'}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {rec.difference !== null ? formatDifference(rec.difference) : '—'}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">대기중</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                * TYPE-C 매장은 매월 말 POS 데이터를 일괄 수신하여 대사합니다.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* POS 미수신 */}
        <TabsContent value="pos-alarm" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>POS 미수신 알람 목록</CardTitle>
              <CardDescription>타입별 기준일 초과 매장</CardDescription>
            </CardHeader>
            <CardContent>
              {posAlarmStores.length > 0 ? (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>매장명</TableHead>
                        <TableHead>POS타입</TableHead>
                        <TableHead>최종 수신일</TableHead>
                        <TableHead>미수신 일수</TableHead>
                        <TableHead>알람 기준</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {posAlarmStores.map((store) => {
                        const daysSince = Math.floor((new Date('2026-03-27').getTime() - new Date(store.lastPosReceived).getTime()) / (1000 * 60 * 60 * 24))
                        return (
                          <TableRow key={store.id} className="bg-red-50/50">
                            <TableCell className="font-medium">
                              <Link href={`/stores/${store.id}`} className="hover:underline">
                                {store.name}
                              </Link>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{getPosTypeLabel(store.posType)}</Badge>
                            </TableCell>
                            <TableCell>{store.lastPosReceived}</TableCell>
                            <TableCell className="text-red-600 font-medium">{daysSince}일</TableCell>
                            <TableCell>{store.posAlarmDays}일</TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle className="h-12 w-12 text-emerald-500 mb-4" />
                  <p className="text-lg font-medium">미수신 알람이 없습니다</p>
                  <p className="text-muted-foreground">모든 매장의 POS 데이터가 정상 수신되고 있습니다.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 예외 처리 */}
        <TabsContent value="exceptions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>예외 처리 내역</CardTitle>
              <CardDescription>부분결제(현금+카드), 할인 건 등 예외 케이스</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>매장명</TableHead>
                      <TableHead>날짜</TableHead>
                      <TableHead className="text-right">VAN/PG</TableHead>
                      <TableHead className="text-right">POS마감</TableHead>
                      <TableHead className="text-right">차이</TableHead>
                      <TableHead>예외 사유</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exceptionCases.map((rec, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{rec.storeName}</TableCell>
                        <TableCell>{rec.date}</TableCell>
                        <TableCell className="text-right font-mono">
                          {formatCurrency(rec.vanPgAmount)}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {rec.posAmount ? formatCurrency(rec.posAmount) : '—'}
                        </TableCell>
                        <TableCell className="text-right font-mono text-amber-600">
                          {rec.difference !== null ? formatDifference(rec.difference) : '—'}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-amber-100 text-amber-700">
                            {rec.reason || '미분류'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                    {exceptionCases.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="h-24 text-center">
                          예외 처리 건이 없습니다.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 엑셀 다운로드 */}
      <div className="flex justify-end">
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          엑셀 다운로드
        </Button>
      </div>
    </div>
  )
}
