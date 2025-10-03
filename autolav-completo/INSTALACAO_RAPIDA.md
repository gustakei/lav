# 🚀 Guia Rápido de Instalação - AutoLav

## ⚡ Instalação Rápida (5 minutos)

### 1. Backend

```bash
cd autolav-backend

# Criar ambiente virtual
python3.11 -m venv venv
source venv/bin/activate  # Linux/Mac
# ou: venv\Scripts\activate  # Windows

# Instalar dependências
pip install -r requirements.txt

# Instalar Playwright
playwright install chromium
playwright install-deps chromium

# Configurar
cp .env.example .env
# Edite o .env e configure:
# - API_TOKEN (gere um token seguro)
# - PORTAL_URL (URL da aba de unidades do seu portal)
# - UNIT_URL_TEMPLATE (padrão de URL das unidades)

# Iniciar
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### 2. Frontend

```bash
cd autolav-frontend

# Instalar dependências
pnpm install
# ou: npm install

# Configurar
cp .env.example .env
# Edite o .env e configure:
# - VITE_API_TOKEN (MESMO token do backend!)

# Iniciar
pnpm run dev
# ou: npm run dev
```

### 3. Configurar Login

1. Abra o frontend em `http://localhost:5173`
2. Clique em "Configurar Login"
3. Insira usuário e senha do portal
4. Pronto! Agora você pode usar o sistema

## 🎯 Uso Básico

1. **Digite as unidades** que deseja consultar (separadas por vírgula)
2. **Selecione o período** (data início e fim)
3. **Clique em "Executar"**
4. **Aguarde** o processamento
5. **Visualize os resultados** e **exporte para CSV** se desejar

## 📝 URLs Importantes

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## ⚠️ IMPORTANTE

### Configuração Obrigatória

No arquivo `.env` do backend, você **DEVE** configurar:

```env
# SUBSTITUA PELA URL REAL DO SEU PORTAL!
PORTAL_URL=https://portal.suaempresa.com.br/unidades

# SUBSTITUA PELO PADRÃO DE URL DAS UNIDADES!
UNIT_URL_TEMPLATE=https://portal.suaempresa.com.br/unidade/{unit_id}
```

**Como descobrir essas URLs:**

1. Acesse o portal da sua empresa
2. Navegue até a aba onde ficam listadas as unidades
3. Copie a URL completa → essa é a `PORTAL_URL`
4. Clique em uma unidade qualquer
5. Observe a URL (ex: `.../unidade/101`)
6. Substitua o número da unidade por `{unit_id}` → essa é a `UNIT_URL_TEMPLATE`

### Gerar Token Seguro

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Use o token gerado em `API_TOKEN` no backend e `VITE_API_TOKEN` no frontend.

## 🐳 Alternativa: Docker

Se preferir usar Docker:

```bash
cd autolav-backend

# Configurar .env primeiro!
cp .env.example .env
# Edite o .env

# Iniciar
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar
docker-compose down
```

## 🆘 Problemas Comuns

### "Login necessário mas credenciais não fornecidas"
→ Configure as credenciais via botão "Configurar Login" no frontend

### "Token de API inválido"
→ Certifique-se de que o token é o MESMO no backend e frontend

### "Timeout ao acessar unidade"
→ Aumente `NAV_TIMEOUT` no `.env` do backend

### "Nenhuma tabela encontrada"
→ Verifique se as URLs estão corretas no `.env`

## 📞 Suporte

Consulte o `README.md` completo para documentação detalhada.

---

**AutoLav** - Automatize, economize tempo! 🚀
