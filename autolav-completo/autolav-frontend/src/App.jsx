import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Loader2, Download, Trash2, Settings, Play, Search, Copy, Check } from 'lucide-react'
import './App.css'
import LoginDialog from './components/LoginDialog'
import UnitResultCard from './components/UnitResultCard'
import { exportToCSV } from './utils/export'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
const API_TOKEN = import.meta.env.VITE_API_TOKEN || ''

function App() {
  // Estados principais
  const [units, setUnits] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState({ current: 0, total: 0 })
  const [loginDialogOpen, setLoginDialogOpen] = useState(false)
  const [hasCredentials, setHasCredentials] = useState(false)

  // Carregar configurações salvas
  useEffect(() => {
    const saved = localStorage.getItem('autolav_config')
    if (saved) {
      try {
        const config = JSON.parse(saved)
        if (config.units) setUnits(config.units)
        if (config.startDate) setStartDate(config.startDate)
        if (config.endDate) setEndDate(config.endDate)
      } catch (e) {
        console.error('Erro ao carregar configurações:', e)
      }
    }

    // Verificar se há credenciais
    checkCredentials()
  }, [])

  const checkCredentials = async () => {
    try {
      const response = await fetch(`${API_URL}/api/login`, {
        headers: { 'x-api-token': API_TOKEN }
      })
      const data = await response.json()
      setHasCredentials(data.has_credentials)
    } catch (e) {
      console.error('Erro ao verificar credenciais:', e)
    }
  }

  const handleSaveConfig = () => {
    const config = { units, startDate, endDate }
    localStorage.setItem('autolav_config', JSON.stringify(config))
    alert('Configurações salvas!')
  }

  const handleClearConfig = () => {
    setUnits('')
    setStartDate('')
    setEndDate('')
    setResults([])
    localStorage.removeItem('autolav_config')
  }

  const handleDiscoverUnits = async () => {
    if (!hasCredentials) {
      alert('Configure as credenciais de login primeiro!')
      setLoginDialogOpen(true)
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/api/discover_units`, {
        method: 'POST',
        headers: {
          'x-api-token': API_TOKEN
        }
      })

      if (!response.ok) throw new Error('Erro ao descobrir unidades')

      const data = await response.json()
      
      // Filtrar unidades sem dados (opcional - pode ser refinado no backend)
      const unitIds = data.units.map(u => u.unit_id).join(',')
      setUnits(unitIds)
      
      alert(`${data.total} unidades descobertas!`)
    } catch (error) {
      console.error('Erro:', error)
      alert('Erro ao descobrir unidades: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleScrape = async () => {
    if (!units.trim()) {
      alert('Informe pelo menos uma unidade!')
      return
    }

    if (!startDate || !endDate) {
      alert('Informe o período (data início e fim)!')
      return
    }

    if (!hasCredentials) {
      alert('Configure as credenciais de login primeiro!')
      setLoginDialogOpen(true)
      return
    }

    setLoading(true)
    setResults([])
    
    // Parse unidades (aceita vírgula, ponto-e-vírgula, quebra de linha)
    const unitList = units
      .split(/[,;\n]/)
      .map(u => u.trim())
      .filter(Boolean)

    setProgress({ current: 0, total: unitList.length })

    try {
      const response = await fetch(`${API_URL}/api/scrape`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-token': API_TOKEN
        },
        body: JSON.stringify({
          units: unitList,
          start_date: startDate,
          end_date: endDate
        })
      })

      if (!response.ok) {
        const error = await response.text()
        throw new Error(error)
      }

      const data = await response.json()
      
      // Atualizar resultados progressivamente (simulação)
      for (let i = 0; i < data.results.length; i++) {
        setProgress({ current: i + 1, total: data.results.length })
        setResults(prev => [...prev, data.results[i]])
        await new Promise(resolve => setTimeout(resolve, 100))
      }

    } catch (error) {
      console.error('Erro:', error)
      alert('Erro ao executar scraping: ' + error.message)
    } finally {
      setLoading(false)
      setProgress({ current: 0, total: 0 })
    }
  }

  const handleExportCSV = () => {
    if (results.length === 0) {
      alert('Nenhum resultado para exportar!')
      return
    }
    exportToCSV(results, startDate, endDate)
  }

  const totalKg = results.reduce((sum, r) => sum + (r.total || 0), 0)
  const successCount = results.filter(r => !r.error).length
  const errorCount = results.filter(r => r.error).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                AutoLav
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Automação de coleta de dados de lavanderia hospitalar
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLoginDialogOpen(true)}
              >
                <Settings className="w-4 h-4 mr-2" />
                {hasCredentials ? 'Atualizar Login' : 'Configurar Login'}
              </Button>
              {hasCredentials && (
                <Badge variant="success" className="bg-green-100 text-green-800">
                  Login configurado
                </Badge>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Formulário principal */}
        <Card className="mb-8 shadow-lg border-blue-100">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-white">
            <CardTitle className="text-2xl">Configuração</CardTitle>
            <CardDescription>
              Configure as unidades e o período para coleta de dados
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-6">
              {/* Unidades */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Unidades
                </label>
                <Textarea
                  placeholder="Digite os IDs das unidades separados por vírgula ou um por linha&#10;Exemplo: 101, 102, 103"
                  value={units}
                  onChange={(e) => setUnits(e.target.value)}
                  rows={4}
                  className="font-mono"
                />
                <div className="mt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDiscoverUnits}
                    disabled={loading}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Detectar todas as unidades
                  </Button>
                </div>
              </div>

              {/* Datas */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Data início
                  </label>
                  <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Data fim
                  </label>
                  <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>

              {/* Botões de ação */}
              <div className="flex flex-wrap gap-3 pt-4 border-t">
                <Button
                  onClick={handleScrape}
                  disabled={loading}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Executar
                    </>
                  )}
                </Button>

                <Button
                  variant="outline"
                  onClick={handleExportCSV}
                  disabled={results.length === 0}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Exportar CSV
                </Button>

                <Button
                  variant="outline"
                  onClick={handleSaveConfig}
                >
                  Salvar Configurações
                </Button>

                <Button
                  variant="outline"
                  onClick={handleClearConfig}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Limpar Tudo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progresso */}
        {loading && progress.total > 0 && (
          <Card className="mb-8 border-blue-200 bg-blue-50/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-blue-900">
                  Processando unidades...
                </span>
                <span className="text-sm text-blue-700">
                  {progress.current} / {progress.total}
                </span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-blue-600 to-blue-700 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${(progress.current / progress.total) * 100}%` }}
                ></div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Resumo */}
        {results.length > 0 && (
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold">{results.length}</div>
                <div className="text-sm opacity-90">Total de unidades</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold">{successCount}</div>
                <div className="text-sm opacity-90">Sucesso</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold">{errorCount}</div>
                <div className="text-sm opacity-90">Erros</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold">{totalKg.toFixed(2)}</div>
                <div className="text-sm opacity-90">Total (kg)</div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Resultados */}
        {results.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Resultados por Unidade</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((result, index) => (
                <UnitResultCard key={index} result={result} />
              ))}
            </div>
          </div>
        )}

        {/* Estado vazio */}
        {!loading && results.length === 0 && (
          <Card className="border-dashed border-2 border-gray-300">
            <CardContent className="pt-12 pb-12 text-center">
              <div className="text-gray-400 mb-4">
                <Play className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Nenhum resultado ainda
              </h3>
              <p className="text-gray-500">
                Configure as unidades e o período, depois clique em "Executar"
              </p>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Dialog de login */}
      <LoginDialog
        open={loginDialogOpen}
        onOpenChange={setLoginDialogOpen}
        onSuccess={() => {
          setHasCredentials(true)
          setLoginDialogOpen(false)
        }}
        apiUrl={API_URL}
        apiToken={API_TOKEN}
      />
    </div>
  )
}

export default App
