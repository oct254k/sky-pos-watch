'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, Download, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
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

import { stores, getStatusColor, getPosTypeLabel, type POSType, type StoreStatus, type ContractType } from '@/lib/data'

const businessTypes = ['전체', '카페', '서적', '편의점', '음식점', '잡화', '의류']
const posTypes: ('전체' | POSType)[] = ['전체', 'TYPE-A', 'TYPE-B', 'TYPE-C']
const storeStatuses: ('전체' | StoreStatus)[] = ['전체', '입점', '운영', '폐점']
const contractTypes: ('전체' | ContractType)[] = ['전체', '고정비', '매출비']

const PAGE_SIZES = [20, 50, 100]

export default function StoresPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [businessTypeFilter, setBusinessTypeFilter] = useState('전체')
  const [posTypeFilter, setPosTypeFilter] = useState<'전체' | POSType>('전체')
  const [statusFilter, setStatusFilter] = useState<'전체' | StoreStatus>('전체')
  const [contractFilter, setContractFilter] = useState<'전체' | ContractType>('전체')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)

  const filteredStores = useMemo(() => {
    return stores.filter((store) => {
      const matchesSearch =
        store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.businessType.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesBusinessType = businessTypeFilter === '전체' || store.businessType === businessTypeFilter
      const matchesPosType = posTypeFilter === '전체' || store.posType === posTypeFilter
      const matchesStatus = statusFilter === '전체' || store.status === statusFilter
      const matchesContract = contractFilter === '전체' || store.contractType === contractFilter

      return matchesSearch && matchesBusinessType && matchesPosType && matchesStatus && matchesContract
    })
  }, [searchQuery, businessTypeFilter, posTypeFilter, statusFilter, contractFilter])

  const totalPages = Math.ceil(filteredStores.length / pageSize)
  const paginatedStores = filteredStores.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">매장 관리</h1>
          <p className="text-muted-foreground">매장 목록</p>
        </div>
      </div>

      {/* 검색 및 필터 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4">
            {/* 검색바 */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="매장명/업종 검색..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
                className="pl-10"
              />
            </div>

            {/* 필터 */}
            <div className="flex flex-wrap gap-2">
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

              <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v as typeof statusFilter); setCurrentPage(1) }}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="상태" />
                </SelectTrigger>
                <SelectContent>
                  {storeStatuses.map((status) => (
                    <SelectItem key={status} value={status}>{status === '전체' ? '상태 전체' : status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={contractFilter} onValueChange={(v) => { setContractFilter(v as typeof contractFilter); setCurrentPage(1) }}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="계약형태" />
                </SelectTrigger>
                <SelectContent>
                  {contractTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type === '전체' ? '계약형태 전체' : type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 테이블 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              전체 <span className="font-medium text-foreground">{filteredStores.length}</span>건
            </p>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              엑셀 다운로드
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">No</TableHead>
                  <TableHead>매장명</TableHead>
                  <TableHead>업종</TableHead>
                  <TableHead>위치</TableHead>
                  <TableHead>계약형태</TableHead>
                  <TableHead>POS타입</TableHead>
                  <TableHead>상태</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedStores.map((store, index) => (
                  <TableRow key={store.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">
                      {(currentPage - 1) * pageSize + index + 1}
                    </TableCell>
                    <TableCell>
                      <Link 
                        href={`/stores/${store.id}`} 
                        className="font-medium hover:underline text-foreground"
                      >
                        {store.name}
                      </Link>
                    </TableCell>
                    <TableCell>{store.businessType}</TableCell>
                    <TableCell className="text-muted-foreground">{store.location}</TableCell>
                    <TableCell>{store.contractType}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{getPosTypeLabel(store.posType)}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(store.status)}>
                        {store.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
                {paginatedStores.length === 0 && (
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
                onClick={() => handlePageChange(currentPage - 1)}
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
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </Button>
                )
              })}
              <Button
                variant="outline"
                size="icon"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages || totalPages === 0}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <Select value={String(pageSize)} onValueChange={(v) => { setPageSize(Number(v)); setCurrentPage(1) }}>
              <SelectTrigger className="w-[130px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PAGE_SIZES.map((size) => (
                  <SelectItem key={size} value={String(size)}>{size}건/페이지</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
