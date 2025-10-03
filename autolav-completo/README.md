# AutoLav

**Sistema de automação para coleta de dados de kg de roupa lavada por unidade em lavanderia hospitalar**

![AutoLav](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Python](https://img.shields.io/badge/python-3.11-blue.svg)
![React](https://img.shields.io/badge/react-18-blue.svg)

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Uso](#uso)
- [Docker](#docker)
- [Testes](#testes)
- [Troubleshooting](#troubleshooting)
- [Estrutura do Projeto](#estrutura-do-projeto)

## 🎯 Sobre o Projeto

O **AutoLav** é um sistema completo que automatiza a coleta de dados de produção (kg de roupa lavada) de múltiplas unidades de uma lavanderia hospitalar através de web scraping inteligente do portal web da empresa.

O sistema elimina a necessidade de acessar manualmente cada unidade, copiar dados e somar valores, economizando horas de trabalho manual toda semana.

### Problema Resolvido

Antes: Acessar manualmente centenas de unidades, uma por uma, copiar dados de kg por dia, somar valores e consolidar em planilha.

Agora: Configurar unidades e período desejado, clicar em "Executar" e obter todos os dados consolidados automaticamente em segundos, com exportação para CSV.

## ✨ Funcionalidades

### Backend (FastAPI + Playwright)

- ✅ **Scraping automatizado** com Playwright headless
- ✅ **Autenticação automática** no portal (detecta tela de login e faz login automaticamente)
- ✅ **Processamento concorrente** de múltiplas unidades (configurável)
- ✅ **Detecção automática de unidades** disponíveis
- ✅ **Parsing inteligente** de datas e valores de kg
- ✅ **Filtragem por período** (data início e fim)
- ✅ **Retry automático** em caso de falhas
- ✅ **Rate limiting** para evitar bloqueios
- ✅ **API REST** protegida com token
- ✅ **Logs detalhados** de todas as operações
- ✅ **Geração de relatórios** CSV e Excel via CLI

### Frontend (React + Vite + Tailwind)

- ✅ **Interface moderna e responsiva**
- ✅ **Configuração de credenciais** via dialog
- ✅ **Detecção automática de unidades**
- ✅ **Entrada flexível de unidades** (vírgula, ponto-e-vírgula, quebra de linha)
- ✅ **Seleção de período** com date pickers
- ✅ **Progresso em tempo real** do scraping
- ✅ **Cards de resultados** por unidade com total destacado
- ✅ **Botão de copiar** total de kg de cada unidade
- ✅ **Exportação para CSV** com um clique
- ✅ **Salvamento de configurações** no localStorage
- ✅ **Resumo visual** com estatísticas (total, sucesso, erros)

## 🚀 Tecnologias

### Backend

- **Python 3.11**
- **FastAPI** - Framework web moderno e rápido
- **Playwright** - Automação de browser headless
- **Pydantic** - Validação de dados
- **Uvicorn** - Servidor ASGI
- **Pytest** - Testes unitários e de integração

### Frontend

- **React 18** - Biblioteca UI
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS** - Framework CSS utility-first
- **shadcn/ui** - Componentes UI modernos
- **Lucide Icons** - Ícones SVG

### DevOps

- **Docker** - Containerização
- **Docker Compose** - Orquestração de containers

## 📦 Instalação

### Pré-requisitos

- Python 3.11+
- Node.js 18+
- pnpm (ou npm)
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/autolav.git
cd autolav
```

### 2. Instalação do Backend

```bash
cd autolav-backend

# Criar ambiente virtual
python3.11 -m venv venv

# Ativar ambiente virtual
# Linux/Mac:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Instalar dependências
pip install -r requirements.txt

# Instalar browsers do Playwright
playwright install chromium
playwright install-deps chromium
```

### 3. Instalação do Frontend

```bash
cd ../autolav-frontend

# Instalar dependências
pnpm install
# ou: npm install
```

## ⚙️ Configuração

### Backend

1. Copie o arquivo de exemplo:

```bash
cd autolav-backend
cp .env.example .env
```

2. Edite o arquivo `.env`:

```env
# Porta do servidor
PORT=8000

# Token de autenticação (GERE UM TOKEN SEGURO!)
API_TOKEN=seu_token_super_secreto_aqui

# Diretórios
STORAGE_DIR=./storage
LOG_DIR=./logs
REPORTS_DIR=./reports

# Concorrência (número de unidades processadas simultaneamente)
MAX_CONCURRENCY=4

# Timeout de navegação em segundos
NAV_TIMEOUT=30

# Delay entre navegações em milissegundos
NAV_DELAY=500

# IMPORTANTE: Configure a URL do portal da sua empresa
PORTAL_URL=https://portal.suaempresa.com.br/unidades

# Template de URL das unidades (use {unit_id} como placeholder)
UNIT_URL_TEMPLATE=https://portal.suaempresa.com.br/unidade/{unit_id}
```

**⚠️ IMPORTANTE:** 

- Substitua `PORTAL_URL` pela URL da aba específica onde ficam listadas as unidades
- Substitua `UNIT_URL_TEMPLATE` pelo padrão de URL das unidades individuais
- Gere um token seguro para `API_TOKEN` (pode usar: `python -c "import secrets; print(secrets.token_urlsafe(32))"`)

### Frontend

1. Copie o arquivo de exemplo:

```bash
cd autolav-frontend
cp .env.example .env
```

2. Edite o arquivo `.env`:

```env
# URL do backend
VITE_API_URL=http://localhost:8000

# Token de API (DEVE SER O MESMO DO BACKEND!)
VITE_API_TOKEN=seu_token_super_secreto_aqui
```

### Gerar Storage State (Opcional mas Recomendado)

O `storage_state.json` armazena cookies e sessão para evitar login repetido:

```bash
cd autolav-backend

# Método 1: Script interativo (abre navegador)
python save_session.py \
  --url "https://portal.suaempresa.com.br" \
  --username "seu_usuario" \
  --password "sua_senha"

# Método 2: Via frontend (recomendado)
# Inicie o backend e frontend, clique em "Configurar Login" na interface
```

## 🎮 Uso

### Iniciar Backend

```bash
cd autolav-backend
source venv/bin/activate  # Linux/Mac
# ou: venv\Scripts\activate  # Windows

python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

O backend estará disponível em: `http://localhost:8000`

Documentação da API: `http://localhost:8000/docs`

### Iniciar Frontend

```bash
cd autolav-frontend
pnpm run dev
# ou: npm run dev
```

O frontend estará disponível em: `http://localhost:5173`

### Usando a Interface Web

1. **Configure o Login**
   - Clique em "Configurar Login" no canto superior direito
   - Insira usuário e senha do portal
   - As credenciais serão salvas de forma segura no backend

2. **Detectar Unidades (Opcional)**
   - Clique em "Detectar todas as unidades"
   - O sistema buscará automaticamente todas as unidades disponíveis

3. **Configurar Scraping**
   - Digite os IDs das unidades (separados por vírgula ou um por linha)
   - Selecione data início e data fim
   - Clique em "Executar"

4. **Visualizar Resultados**
   - Acompanhe o progresso em tempo real
   - Veja os cards com resultados por unidade
   - Clique no botão de copiar para copiar o total de kg de uma unidade
   - Clique em "Exportar CSV" para baixar os dados

5. **Salvar Configurações**
   - Clique em "Salvar Configurações" para guardar unidades e datas
   - Na próxima vez, as configurações estarão pré-preenchidas

### Usando a CLI

#### Gerar Relatório

```bash
cd autolav-backend
source venv/bin/activate

# Gerar relatório CSV
python run_report.py \
  --units "101,102,103,104" \
  --start "2025-04-01" \
  --end "2025-04-07" \
  --format csv \
  --output relatorio_semana14.csv

# Gerar relatório Excel
python run_report.py \
  --units "101,102,103" \
  --start "2025-04-01" \
  --end "2025-04-07" \
  --format excel
```

### Exemplos de Requisições à API

#### Scraping de Unidades

```bash
curl -X POST "http://localhost:8000/api/scrape" \
  -H "Content-Type: application/json" \
  -H "x-api-token: seu_token_aqui" \
  -d '{
    "units": ["101", "102", "103"],
    "start_date": "2025-04-01",
    "end_date": "2025-04-07"
  }'
```

#### Descobrir Unidades

```bash
curl -X POST "http://localhost:8000/api/discover_units" \
  -H "x-api-token: seu_token_aqui"
```

#### Health Check

```bash
curl "http://localhost:8000/health"
```

## 🐳 Docker

### Build e Run com Docker Compose

```bash
cd autolav-backend

# Copiar e configurar .env
cp .env.example .env
# Edite o .env com suas configurações

# Build e iniciar
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar
docker-compose down
```

### Build Manual

```bash
cd autolav-backend

# Build da imagem
docker build -t autolav-backend .

# Run
docker run -d \
  -p 8000:8000 \
  -v $(pwd)/logs:/app/logs \
  -v $(pwd)/reports:/app/reports \
  -v $(pwd)/storage:/app/storage \
  --env-file .env \
  --name autolav-backend \
  autolav-backend
```

## 🧪 Testes

### Testes Unitários

```bash
cd autolav-backend
source venv/bin/activate

# Executar todos os testes
pytest

# Executar com cobertura
pytest --cov=app --cov-report=html

# Executar testes específicos
pytest tests/test_parser.py
```

### Testes de Parsing

Os testes unitários cobrem:
- Parsing de valores de kg (vários formatos)
- Parsing de datas (vários formatos)
- Filtragem por intervalo de datas
- Cálculo de totais
- Normalização de IDs de unidades

## 🔧 Troubleshooting

### Problema: "Login necessário mas credenciais não fornecidas"

**Solução:** Configure as credenciais via interface web (botão "Configurar Login") ou gere o `storage_state.json` com o script `save_session.py`.

### Problema: "Timeout ao acessar unidade"

**Soluções:**
- Aumente o `NAV_TIMEOUT` no `.env` (padrão: 30s)
- Verifique sua conexão com a internet
- Verifique se a URL do portal está correta

### Problema: "Nenhuma tabela encontrada na página"

**Soluções:**
- Verifique se a URL da unidade está correta
- O portal pode ter mudado a estrutura HTML
- Ajuste os seletores CSS (veja seção abaixo)

### Problema: "Token de API inválido"

**Solução:** Certifique-se de que o `API_TOKEN` no `.env` do backend é o mesmo que o `VITE_API_TOKEN` no `.env` do frontend.

### Ajustando Seletores CSS

Se o portal mudou a estrutura HTML, você pode precisar ajustar os seletores:

1. Abra o portal no navegador
2. Pressione F12 (DevTools)
3. Inspecione a tabela de dados
4. Clique com botão direito no elemento → Copy → Copy selector
5. Atualize os seletores no código:
   - Backend: `app/scraper.py` → método `extract_table_data`
   - Frontend: Passe seletores customizados na requisição

### Problema: "Muitas unidades falhando"

**Soluções:**
- Reduza `MAX_CONCURRENCY` no `.env` (ex: de 4 para 2)
- Aumente `NAV_DELAY` no `.env` (ex: de 500 para 1000)
- Verifique se o portal não está bloqueando por rate limiting

### Problema: CAPTCHA aparecendo

**Soluções:**
- Use `storage_state.json` para manter sessão autenticada
- Reduza a concorrência e aumente delays
- Considere fazer login manual uma vez e salvar a sessão

## 📁 Estrutura do Projeto

```
autolav/
├── autolav-backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # Aplicação FastAPI
│   │   ├── config.py            # Configurações
│   │   ├── logger.py            # Sistema de logging
│   │   ├── models.py            # Modelos Pydantic
│   │   ├── parser.py            # Funções de parsing
│   │   └── scraper.py           # Scraper Playwright
│   ├── tests/
│   │   ├── __init__.py
│   │   └── test_parser.py       # Testes unitários
│   ├── logs/                    # Logs da aplicação
│   ├── reports/                 # Relatórios gerados
│   ├── storage/                 # Storage state
│   ├── .env.example             # Exemplo de configuração
│   ├── .gitignore
│   ├── Dockerfile               # Dockerfile do backend
│   ├── docker-compose.yml       # Docker Compose
│   ├── pytest.ini               # Configuração pytest
│   ├── requirements.txt         # Dependências Python
│   ├── run_report.py            # Script CLI para relatórios
│   └── save_session.py          # Script para gerar storage_state
│
├── autolav-frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ui/              # Componentes shadcn/ui
│   │   │   ├── LoginDialog.jsx  # Dialog de login
│   │   │   └── UnitResultCard.jsx # Card de resultado
│   │   ├── utils/
│   │   │   └── export.js        # Utilitário de exportação
│   │   ├── App.css              # Estilos principais
│   │   ├── App.jsx              # Componente principal
│   │   ├── index.css            # Estilos globais
│   │   └── main.jsx             # Entry point
│   ├── .env.example             # Exemplo de configuração
│   ├── .gitignore
│   ├── index.html               # HTML principal
│   ├── package.json             # Dependências Node
│   ├── pnpm-lock.yaml
│   ├── vite.config.js           # Configuração Vite
│   └── components.json          # Configuração shadcn
│
└── README.md                    # Este arquivo
```

## 📝 Notas Importantes

### Segurança

- ⚠️ **Nunca versione** o arquivo `.env` ou `storage_state.json`
- ⚠️ Use tokens fortes e únicos em produção
- ⚠️ Em produção, configure CORS adequadamente no backend
- ⚠️ Considere usar HTTPS em produção

### Performance

- O `MAX_CONCURRENCY` padrão é 4 (conservador)
- Você pode aumentar para 8-10 se o portal permitir
- Monitore os logs para identificar bloqueios
- O `NAV_DELAY` de 500ms ajuda a evitar rate limiting

### Manutenção

- Verifique os logs regularmente em `logs/`
- Atualize o `storage_state.json` se o login expirar
- Ajuste seletores se o portal mudar a estrutura HTML
- Mantenha backups dos relatórios gerados

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto é de uso interno. Todos os direitos reservados.

## 👤 Autor

Desenvolvido para automação de processos em lavanderia hospitalar.

## 🙏 Agradecimentos

- FastAPI pela excelente framework
- Playwright pela automação de browser robusta
- shadcn/ui pelos componentes UI lindos
- Tailwind CSS pelo framework CSS incrível

---

**AutoLav** - Automatize, economize tempo, aumente a produtividade! 🚀
