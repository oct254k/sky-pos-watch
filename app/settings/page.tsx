'use client'

import { useState } from 'react'
import { Save, RotateCcw, CheckCircle, Plus } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'

import { defaultThresholds } from '@/lib/data'

interface ExternalDataSource {
  id: string
  name: string
  status: 'normal' | 'error'
  lastReceived: string
  enabled: boolean
}

interface User {
  id: string
  name: string
  role: string
  permissions: string
}

const initialExternalDataSources: ExternalDataSource[] = [
  { id: 'passengers', name: '일별 탑승객 수', status: 'normal', lastReceived: '2026-03-27 08:00', enabled: true },
  { id: 'flights', name: '항공편 수', status: 'normal', lastReceived: '2026-03-27 08:00', enabled: true },
  { id: 'weather', name: '날씨 정보', status: 'normal', lastReceived: '2026-03-27 06:00', enabled: true },
  { id: 'holidays', name: '공휴일/연휴 정보', status: 'normal', lastReceived: '2026-03-01 00:00', enabled: true },
]

const initialUsers: User[] = [
  { id: 'U001', name: '관리자A', role: '시스템관리자', permissions: '전체 접근' },
  { id: 'U002', name: '담당자B', role: '매출관리자', permissions: '조회 + 판정변경' },
  { id: 'U003', name: '담당자C', role: '매출관리자', permissions: '조회 + 판정변경' },
  { id: 'U004', name: '뷰어D', role: '조회전용', permissions: '조회만 가능' },
]

export default function SettingsPage() {
  // 매출 이상 감지 기준
  const [surgeThreshold, setSurgeThreshold] = useState(defaultThresholds.surgeThreshold)
  const [dropThreshold, setDropThreshold] = useState(defaultThresholds.dropThreshold)
  const [discrepancyTolerance, setDiscrepancyTolerance] = useState(defaultThresholds.discrepancyTolerance)
  const [consecutiveAnomalyCount, setConsecutiveAnomalyCount] = useState(defaultThresholds.consecutiveAnomalyCount)

  // POS 미수신 알람 기준
  const [posAlarmDaysA, setPosAlarmDaysA] = useState(defaultThresholds.posAlarmDaysA)
  const [posAlarmDaysB, setPosAlarmDaysB] = useState(defaultThresholds.posAlarmDaysB)
  const [posAlarmDaysC, setPosAlarmDaysC] = useState(defaultThresholds.posAlarmDaysC)

  // 외부 데이터 연동
  const [externalDataSources, setExternalDataSources] = useState(initialExternalDataSources)

  // 사용자 관리
  const [users] = useState(initialUsers)

  // 저장 상태
  const [saved, setSaved] = useState(false)

  const handleToggleExternalData = (id: string) => {
    setExternalDataSources(prev =>
      prev.map(source =>
        source.id === id ? { ...source, enabled: !source.enabled } : source
      )
    )
    setSaved(false)
  }

  const handleSave = () => {
    // 프로토타입이므로 실제 저장 로직 없음
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleReset = () => {
    setSurgeThreshold(defaultThresholds.surgeThreshold)
    setDropThreshold(defaultThresholds.dropThreshold)
    setDiscrepancyTolerance(defaultThresholds.discrepancyTolerance)
    setConsecutiveAnomalyCount(defaultThresholds.consecutiveAnomalyCount)
    setPosAlarmDaysA(defaultThresholds.posAlarmDaysA)
    setPosAlarmDaysB(defaultThresholds.posAlarmDaysB)
    setPosAlarmDaysC(defaultThresholds.posAlarmDaysC)
    setSaved(false)
  }

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">설정</h1>
          <p className="text-muted-foreground">임계치 관리</p>
        </div>
      </div>

      {/* 매출 이상 감지 기준 */}
      <Card>
        <CardHeader>
          <CardTitle>매출 이상 감지 기준</CardTitle>
          <CardDescription>급등/급락 및 신고 불일치 판정 기준값을 설정합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Field>
                <FieldLabel htmlFor="surgeThreshold">급등 기준 (전월 대비)</FieldLabel>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">+</span>
                  <Input
                    id="surgeThreshold"
                    type="number"
                    value={surgeThreshold}
                    onChange={(e) => { setSurgeThreshold(Number(e.target.value)); setSaved(false) }}
                    className="w-24"
                  />
                  <span className="text-muted-foreground">%</span>
                </div>
              </Field>

              <Field>
                <FieldLabel htmlFor="dropThreshold">급락 기준 (전월 대비)</FieldLabel>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">-</span>
                  <Input
                    id="dropThreshold"
                    type="number"
                    value={dropThreshold}
                    onChange={(e) => { setDropThreshold(Number(e.target.value)); setSaved(false) }}
                    className="w-24"
                  />
                  <span className="text-muted-foreground">%</span>
                </div>
              </Field>

              <Field>
                <FieldLabel htmlFor="discrepancyTolerance">신고 불일치 허용 범위</FieldLabel>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">±</span>
                  <Input
                    id="discrepancyTolerance"
                    type="number"
                    value={discrepancyTolerance}
                    onChange={(e) => { setDiscrepancyTolerance(Number(e.target.value)); setSaved(false) }}
                    className="w-24"
                  />
                  <span className="text-muted-foreground">%</span>
                </div>
              </Field>

              <Field>
                <FieldLabel htmlFor="consecutiveCount">연속 이상 알람 기준</FieldLabel>
                <div className="flex items-center gap-2">
                  <Input
                    id="consecutiveCount"
                    type="number"
                    value={consecutiveAnomalyCount}
                    onChange={(e) => { setConsecutiveAnomalyCount(Number(e.target.value)); setSaved(false) }}
                    className="w-24"
                  />
                  <span className="text-muted-foreground">회 연속</span>
                </div>
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      {/* POS 미수신 알람 기준 */}
      <Card>
        <CardHeader>
          <CardTitle>POS 미수신 알람 기준</CardTitle>
          <CardDescription>POS 타입별 데이터 미수신 알람 기준일을 설정합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-6 sm:grid-cols-3">
              <Field>
                <FieldLabel htmlFor="posAlarmA">TYPE-A (자동전송)</FieldLabel>
                <div className="flex items-center gap-2">
                  <Input
                    id="posAlarmA"
                    type="number"
                    value={posAlarmDaysA}
                    onChange={(e) => { setPosAlarmDaysA(Number(e.target.value)); setSaved(false) }}
                    className="w-24"
                  />
                  <span className="text-muted-foreground">일 미수신 시 알람</span>
                </div>
              </Field>

              <Field>
                <FieldLabel htmlFor="posAlarmB">TYPE-B (일수동)</FieldLabel>
                <div className="flex items-center gap-2">
                  <Input
                    id="posAlarmB"
                    type="number"
                    value={posAlarmDaysB}
                    onChange={(e) => { setPosAlarmDaysB(Number(e.target.value)); setSaved(false) }}
                    className="w-24"
                  />
                  <span className="text-muted-foreground">일 미수신 시 알람</span>
                </div>
              </Field>

              <Field>
                <FieldLabel htmlFor="posAlarmC">TYPE-C (월일괄)</FieldLabel>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">매월</span>
                  <Input
                    id="posAlarmC"
                    type="number"
                    value={posAlarmDaysC}
                    onChange={(e) => { setPosAlarmDaysC(Number(e.target.value)); setSaved(false) }}
                    className="w-24"
                  />
                  <span className="text-muted-foreground">일까지 미수신 시 알람</span>
                </div>
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      {/* 외부 데이터 연동 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>외부 데이터 연동 설정</CardTitle>
          <CardDescription>이상 감지 맥락 보정용 외부 데이터 연동을 관리합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>항목</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>최종 수신</TableHead>
                  <TableHead>연동</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {externalDataSources.map((source) => (
                  <TableRow key={source.id}>
                    <TableCell className="font-medium">{source.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CheckCircle className={`h-4 w-4 ${source.status === 'normal' ? 'text-emerald-500' : 'text-red-500'}`} />
                        <span className={source.status === 'normal' ? 'text-emerald-600' : 'text-red-600'}>
                          {source.status === 'normal' ? '정상' : '오류'}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{source.lastReceived}</TableCell>
                    <TableCell>
                      <Switch
                        checked={source.enabled}
                        onCheckedChange={() => handleToggleExternalData(source.id)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            * 프로토타입에서는 더미 데이터로 표시됩니다.
          </p>
        </CardContent>
      </Card>

      {/* 사용자 권한 관리 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>사용자 권한 관리</CardTitle>
            <CardDescription>시스템 사용자 및 접근 권한을 관리합니다.</CardDescription>
          </div>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            사용자 추가
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>사용자명</TableHead>
                  <TableHead>역할</TableHead>
                  <TableHead>권한</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{user.role}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{user.permissions}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* 저장/초기화 버튼 */}
      <div className="flex items-center gap-4">
        <Button onClick={handleSave} disabled={saved}>
          {saved ? (
            <>
              <CheckCircle className="mr-2 h-4 w-4" />
              저장됨
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              저장
            </>
          )}
        </Button>
        <Button variant="outline" onClick={handleReset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          초기화
        </Button>
      </div>
    </div>
  )
}
