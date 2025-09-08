# 🎬 WeMovies - Testes Automatizados E2E

## 📋 Sobre o Projeto

Este projeto contém testes automatizados end-to-end (E2E) para o e-commerce WeMovies, desenvolvido com **Playwright** e **TypeScript**. Os testes cobrem os fluxos críticos de compra, desde a validação da homepage até a finalização do pedido.

## 🚀 Tecnologias Utilizadas

- **Playwright 1.55.0** - Framework de automação de testes
- **TypeScript** - Linguagem de programação
- **Node.js** - Ambiente de execução
- **HTML Reporter** - Relatórios de testes interativos

## 📁 Estrutura do Projeto

```
wemovies-e2e/
├── tests/
│   ├── add-to-cart.spec.ts          # CT-02: Adicionar produtos ao carrinho
│   ├── checkout-flow.spec.ts        # CT-07: Fluxo completo de checkout
│   └── home-validation.spec.ts      # CT-01: Validação da homepage
├── tests_manuals/
│   ├── tests_scenarios.md           # Cenários de teste manuais
│   └── propostas_melhoria_cobertura.md # Sugestões de melhoria
├── playwright.config.ts             # Configuração do Playwright
├── package.json                     # Dependências e scripts
├── tsconfig.json                    # Configuração do TypeScript
├── test-results/                    # Resultados de testes (gerado)
├── playwright-report/               # Relatórios HTML (gerado)
└── .gitignore                      # Arquivos ignorados pelo Git
```

## 🧪 Cenários de Teste Implementados

### ✅ CT-01: Validar home do WeMovies
- Acessa a página inicial
- Valida URL correta
- Verifica exibição do título "WeMovies"

### ✅ CT-02: Adicionar filme ao carrinho  
- Adiciona "Homem Aranha" ao carrinho
- Verifica contador do carrinho
- Valida item no carrinho com preço correto

### ✅ CT-07: Finalizar compra e validar tela de pedido confirmado
- Fluxo completo de checkout
- Valida tela de confirmação de compra
- Verifica mensagem de sucesso

## ⚙️ Configuração do Ambiente

### Pré-requisitos
- Node.js 16+ 
- NPM ou Yarn

### Instalação
```bash
# Clone o repositório
git clone <url-do-repositorio>
cd wemovies-e2e

# Instale as dependências
npm install

# Instale os browsers para testes
npx playwright install
```

## 🎮 Comandos de Execução

```bash
# Executar todos os testes em modo headless
npm run test:e2e

# Executar testes com navegador visível
npm run test:e2e:headed

# Executar com interface visual do Playwright
npm run test:e2e:ui

# Executar teste específico
npx playwright test tests/add-to-cart.spec.ts --headed

# Executar em browser específico
npx playwright test tests/checkout-flow.spec.ts --project=chromium

# Gerar relatório HTML
npx playwright show-report
```

## 📊 Scripts Disponíveis

```json
{
  "test:e2e": "playwright test",
  "test:e2e:headed": "playwright test --headed",
  "test:e2e:ui": "playwright test --ui",
  "test:e2e:chrome": "playwright test --project=chromium",
  "test:e2e:firefox": "playwright test --project=firefox",
  "test:e2e:webkit": "playwright test --project=webkit"
}
```

## 🌐 Configuração Multi-Browser

O projeto está configurado para executar testes em:
- **Chromium** (Chrome/Edge)
- **Firefox**
- **WebKit** (Safari)

## 📈 Relatórios e Resultados

- **Relatório HTML**: `playwright-report/index.html`
- **Screenshots**: Capturados automaticamente em falhas
- **Vídeos**: Gravados em caso de falhas (configurável)
- **Traces**: Logs detalhados para debugging

## 🛠️ Estratégia de Testes

### Seletores Utilizados
- **XPath absoluto** para elementos específicos
- **Seletores de texto** para validações de conteúdo
- **Wait strategies** para garantir estabilidade

### Padrões Implementados
- **Hooks**: `beforeEach` para setup consistente
- **Asserções**: Validações robustas com `expect`
- **Timeouts**: Configurados para ambientes lentos

## 🔧 Configuração do Playwright

```typescript
// playwright.config.ts
export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    baseURL: 'http://wemovies-qa.s3-website.us-east-2.amazonaws.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure'
  }
});
```

## 📝 Documentação Adicional

- **Cenários de Teste**: `tests_manuals/tests_scenarios.md`
- **Melhorias de Cobertura**: `tests_manuals/propostas_melhoria_cobertura.md`

## 🆘 Solução de Problemas

### Erros Comuns
```bash
# Reinstalar dependências
rm -rf node_modules package-lock.json
npm install

# Reinstalar browsers
npx playwright install

# Verificar se o site está acessível
curl http://wemovies-qa.s3-website.us-east-2.amazonaws.com
```

### Debugging
```bash
# Executar com debug
npx playwright test --debug

# Abrir Playwright Inspector
npx playwright open http://wemovies-qa.s3-website.us-east-2.amazonaws.com
```

## 📞 Suporte

Em caso de problemas:
1. Verifique a documentação do [Playwright](https://playwright.dev/docs/intro)
2. Consulte os relatórios HTML gerados
3. Execute testes com `--headed` para visualização

---

**Desenvolvido para automação de testes do WeMovies** 🎬🛒

## ⚠️ Próximos Passos Recomendados

### Adicionar Integração Contínua
Crie um arquivo `.github/workflows/playwright.yml` para CI:

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
    - run: npm install
    - run: npx playwright install
    - run: npm run test:e2e
```

### Expandir Cobertura de Testes
- Adicionar testes de responsividade mobile
- Implementar testes de acessibilidade  
- Criar testes de performance

### Melhorar Relatórios
- Integrar com ferramentas de dashboard
- Configurar notificações de resultados
- Adicionar métricas de cobertura
