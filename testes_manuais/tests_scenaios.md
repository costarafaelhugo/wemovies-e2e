# WeMovies - Cenários de Teste Manual (BDD)

### CT-01: Visualizar lista de filmes na Home

**Descrição:** Usuário acessa a home e vê a lista completa de filmes disponíveis.
**Critérios de Aceitação:** Todos os filmes do protótipo aparecem com título, imagem e preço.
**Passos (Gherkin):**

```gherkin
Dado que estou na página inicial
Quando a página carregar completamente
Então devo ver pelo menos 5 filmes listados
E cada filme deve exibir título, imagem e preço
```

### CT-02: Adicionar filme ao carrinho

**Descrição:** Usuário adiciona um filme ao carrinho a partir da home.
**Critérios de Aceitação:** O filme selecionado aparece no carrinho com preço correto e quantidade inicial = 1.
**Passos (Gherkin):**

```gherkin
Dado que estou na página inicial
Quando clico no botão "Adicionar ao carrinho" de um filme
Então o carrinho deve mostrar o filme adicionado
E a quantidade deve ser 1
E o preço exibido deve ser correto
```

### CT-03: Atualizar/remover item do carrinho

**Descrição:** Usuário altera quantidade ou remove item do carrinho.
**Critérios de Aceitação:** O carrinho atualiza a quantidade e o preço corretamente; remoção exclui o item.
**Passos (Gherkin):**

```gherkin
Dado que tenho 1 filme no carrinho
Quando aumento a quantidade para 2
Então o preço total deve ser duplicado
Quando removo o filme
Então o carrinho deve ficar vazio
```

### CT-04: Validar cálculo de preço total no carrinho

**Descrição:** O preço total do carrinho é recalculado corretamente ao adicionar, remover ou alterar quantidade de itens.
**Critérios de Aceitação:** Preço total = soma de (quantidade × preço unitário) de cada item.
**Passos (Gherkin):**

```gherkin
Dado que tenho múltiplos filmes no carrinho
Quando altero a quantidade de um item
Então o preço total do carrinho deve ser atualizado corretamente
```

### CT-05: Persistência do carrinho

**Descrição:** O conteúdo do carrinho é mantido após recarregar a página.
**Critérios de Aceitação:** Itens adicionados permanecem no carrinho após reload.
**Passos (Gherkin):**

```gherkin
Dado que adicionei itens ao carrinho
Quando recarrego a página
Então os mesmos itens devem continuar no carrinho
E as quantidades devem ser mantidas
```

### CT-06: Navegação Home → Carrinho → Home

**Descrição:** Usuário pode navegar entre home e carrinho sem perder dados.
**Critérios de Aceitação:** Ao voltar da página do carrinho para home, o estado do carrinho permanece.
**Passos (Gherkin):**

```gherkin
Dado que estou na página inicial
E adicionei filmes ao carrinho
Quando clico no ícone do carrinho
Então devo ver os itens adicionados
Quando volto para a página inicial
Então os itens no carrinho ainda devem estar presentes
```

### CT-07: Finalizar compra

**Descrição:** Usuário conclui o checkout.
**Critérios de Aceitação:** Tela de compra realizada é exibida com mensagem de confirmação e detalhes do pedido.
**Passos (Gherkin):**

```gherkin
Dado que tenho itens no carrinho
Quando clico em "Finalizar Compra"
Então devo ver a tela "Compra realizada"
E a mensagem de confirmação do pedido
```

### CT-08: Mensagens de erro para carrinho vazio

**Descrição:** Usuário tenta entrar no carrinho vazio.
**Critérios de Aceitação:** Sistema exibe mensagem de erro e impede checkout.
**Passos (Gherkin):**

```gherkin
Dado que meu carrinho está vazio
Quando clico no icone do carrinho
Então devo ver uma mensagem de erro informando que o carrinho está vazio
E o checkout não deve ser processado
```

### CT-09: Testar compatibilidade mobile

**Descrição:** A interface funciona corretamente em viewport mobile (ex: 375x812).
**Critérios de Aceitação:** Home, carrinho e checkout são acessíveis, botões clicáveis, e elementos não quebram layout.
**Passos (Gherkin):**

```gherkin
Dado que acesso a aplicação em dispositivo móvel
Quando navego pelas telas Home, Carrinho e Compra realizada
Então todos os elementos devem estar visíveis e clicáveis
E o layout não deve quebrar
```

### CT-10: Testar compatibilidade multi-browser

**Descrição:** A aplicação deve funcionar em Chromium, Firefox e Webkit.
**Critérios de Aceitação:** Todos os fluxos (adicionar ao carrinho, remover item, finalizar compra) funcionam corretamente em todos os browsers.
**Passos (Gherkin):**

```gherkin
Dado que acesso a aplicação em Chromium, Firefox e Webkit
Quando executo os fluxos principais (Home → Carrinho → Compra)
Então não devem ocorrer erros
E todos os elementos interativos devem funcionar
```
