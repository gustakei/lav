import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Copy, Check, AlertCircle } from 'lucide-react'

export default function UnitResultCard({ result }) {
  const [copied, setCopied] = useState(false)

  const handleCopyTotal = () => {
    navigator.clipboard.writeText(result.total.toString())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const hasError = !!result.error
  const hasData = result.rows && result.rows.length > 0

  return (
    <Card className={`transition-all duration-200 hover:shadow-lg ${hasError ? 'border-red-300 bg-red-50/30' : 'border-blue-100'}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Unidade {result.unit_id}</CardTitle>
          {hasError ? (
            <Badge variant="destructive" className="gap-1">
              <AlertCircle className="w-3 h-3" />
              Erro
            </Badge>
          ) : (
            <Badge variant="success" className="bg-green-100 text-green-800">
              Sucesso
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {hasError ? (
          <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
            {result.error}
          </div>
        ) : (
          <>
            {/* Total */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm opacity-90 mb-1">Total</div>
                  <div className="text-3xl font-bold">{result.total.toFixed(2)} kg</div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-white hover:bg-white/20"
                  onClick={handleCopyTotal}
                >
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Tabela de dados */}
            {hasData ? (
              <div className="max-h-64 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="text-left p-2 font-medium text-gray-700">Data</th>
                      <th className="text-right p-2 font-medium text-gray-700">Kg</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {result.rows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="p-2 text-gray-600">
                          {new Date(row.date).toLocaleDateString('pt-BR')}
                        </td>
                        <td className="p-2 text-right font-medium text-gray-900">
                          {row.kg.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center text-gray-500 text-sm py-4">
                Nenhum dado encontrado para o período
              </div>
            )}

            {/* Contagem de dias */}
            {hasData && (
              <div className="mt-3 text-xs text-gray-500 text-center">
                {result.rows.length} {result.rows.length === 1 ? 'dia' : 'dias'} com dados
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
