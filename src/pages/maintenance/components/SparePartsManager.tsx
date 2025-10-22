import React, { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { 
  Plus,
  Edit,
  Trash2,
  Shield,
  ShieldOff,
  Wrench,
  RotateCcw
} from 'lucide-react'
import type { SparePart, SparePartFormData } from '../types'
import { sparePartSchema, formatCurrency, SparePartAction } from '../types'

interface SparePartsManagerProps {
  spareParts: SparePart[]
  isEditable: boolean
  onUpdate: (spareParts: SparePart[]) => void
}

export const SparePartsManager: React.FC<SparePartsManagerProps> = ({
  spareParts,
  isEditable,
  onUpdate
}) => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingPart, setEditingPart] = useState<SparePart | null>(null)

  const form = useForm<SparePartFormData>({
    resolver: zodResolver(sparePartSchema),
    defaultValues: {
      name: '',
      sku: '',
      quantity: 1,
      unitPrice: 0,
      action: SparePartAction.REPAIR,
      isWarrantyCovered: false,
      serviceFee: 0,
      notes: ''
    }
  })

  const onSubmit = (data: SparePartFormData) => {
    const newPart: SparePart = {
      id: editingPart?.id || `sp-${Date.now()}`,
      ...data
    }

    let updatedParts: SparePart[]
    
    if (editingPart) {
      // Update existing part
      updatedParts = spareParts.map(part => 
        part.id === editingPart.id ? newPart : part
      )
    } else {
      // Add new part
      updatedParts = [...spareParts, newPart]
    }

    onUpdate(updatedParts)
    handleCloseDialog()
  }

  const handleEdit = (part: SparePart) => {
    setEditingPart(part)
    form.reset({
      name: part.name,
      sku: part.sku,
      quantity: part.quantity,
      unitPrice: part.unitPrice,
      action: part.action,
      isWarrantyCovered: part.isWarrantyCovered,
      serviceFee: part.serviceFee,
      notes: part.notes || ''
    })
    setIsAddDialogOpen(true)
  }

  const handleDelete = (partId: string) => {
    const updatedParts = spareParts.filter(part => part.id !== partId)
    onUpdate(updatedParts)
  }

  const handleCloseDialog = () => {
    setIsAddDialogOpen(false)
    setEditingPart(null)
    form.reset()
  }

  const calculateSubtotal = (part: SparePart) => {
    const partCost = part.isWarrantyCovered ? 0 : part.unitPrice * part.quantity
    return partCost + part.serviceFee
  }

  const totalServiceFee = spareParts.reduce((sum, part) => sum + part.serviceFee, 0)
  const totalPartCost = spareParts.reduce((sum, part) => 
    sum + (part.isWarrantyCovered ? 0 : part.unitPrice * part.quantity), 0
  )
  const grandTotal = totalServiceFee + totalPartCost

  return (
    <div className="space-y-4">
      {/* Header */}
      {isEditable && (
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            Kelola spare parts untuk maintenance ini
          </p>
          
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Tambah Spare Part
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  {editingPart ? 'Edit Spare Part' : 'Tambah Spare Part'}
                </DialogTitle>
                <DialogDescription>
                  {editingPart 
                    ? 'Update informasi spare part'
                    : 'Tambahkan spare part baru untuk maintenance ini'
                  }
                </DialogDescription>
              </DialogHeader>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nama Spare Part</FormLabel>
                          <FormControl>
                            <Input placeholder="Contoh: Engine Oil Filter" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="sku"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>SKU</FormLabel>
                          <FormControl>
                            <Input placeholder="Contoh: EL-OF-001" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="quantity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Quantity</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              min="1"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="unitPrice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Harga per Unit (IDR)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              min="0"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="action"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tindakan</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih tindakan" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value={SparePartAction.REPAIR}>Perbaikan</SelectItem>
                              <SelectItem value={SparePartAction.REPLACE}>Penggantian</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="serviceFee"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Biaya Jasa (IDR)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              min="0"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="isWarrantyCovered"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">Garansi</FormLabel>
                          <div className="text-sm text-muted-foreground">
                            Apakah spare part ini ditanggung garansi?
                          </div>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Catatan (Opsional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Catatan tambahan..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={handleCloseDialog}>
                      Batal
                    </Button>
                    <Button type="submit">
                      {editingPart ? 'Update' : 'Tambah'}
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      )}

      {/* Table */}
      {spareParts.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Belum ada spare part yang ditambahkan</p>
          {isEditable && (
            <p className="text-sm text-muted-foreground mt-1">
              Klik "Tambah Spare Part" untuk menambahkan
            </p>
          )}
        </div>
      ) : (
        <>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Spare Part</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead className="text-center">Qty</TableHead>
                  <TableHead className="text-right">Harga Satuan</TableHead>
                  <TableHead className="text-center">Tindakan</TableHead>
                  <TableHead className="text-center">Garansi</TableHead>
                  <TableHead className="text-right">Biaya Jasa</TableHead>
                  <TableHead className="text-right">Subtotal</TableHead>
                  {isEditable && <TableHead className="text-center">Aksi</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {spareParts.map((part) => (
                  <TableRow key={part.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{part.name}</p>
                        {part.notes && (
                          <p className="text-sm text-muted-foreground">{part.notes}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{part.sku}</TableCell>
                    <TableCell className="text-center">{part.quantity}</TableCell>
                    <TableCell className="text-right font-mono">
                      {formatCurrency(part.unitPrice)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="gap-1">
                        {part.action === SparePartAction.REPAIR ? (
                          <>
                            <Wrench className="h-3 w-3" />
                            Perbaikan
                          </>
                        ) : (
                          <>
                            <RotateCcw className="h-3 w-3" />
                            Penggantian
                          </>
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {part.isWarrantyCovered ? (
                        <Badge variant="default" className="gap-1">
                          <Shield className="h-3 w-3" />
                          Ya
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="gap-1">
                          <ShieldOff className="h-3 w-3" />
                          Tidak
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      {formatCurrency(part.serviceFee)}
                    </TableCell>
                    <TableCell className="text-right font-mono font-semibold">
                      {formatCurrency(calculateSubtotal(part))}
                    </TableCell>
                    {isEditable && (
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(part)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(part.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Summary */}
          <div className="border rounded-lg p-4 bg-muted/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Biaya Jasa:</span>
                <span className="font-mono font-semibold">{formatCurrency(totalServiceFee)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Biaya Part:</span>
                <span className="font-mono font-semibold">{formatCurrency(totalPartCost)}</span>
              </div>
              <div className="flex justify-between text-base">
                <span className="font-semibold">Grand Total:</span>
                <span className="font-mono font-bold">{formatCurrency(grandTotal)}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default SparePartsManager