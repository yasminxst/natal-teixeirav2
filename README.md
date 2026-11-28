# Natal Teixeira 🎄

Aplicação web **100% front-end e estática** (sem backend e sem banco de dados externo), com tema **Natal Noturno Sofisticado**, criada para celebrar o Natal da Família Teixeira com:

- **Galeria da Família** em formato Bento Grid responsivo com filtros por edição e Modal Lightbox.
- **Amigo Oculto Seguro** com algoritmo *Derangement* (ninguém tira a si mesmo), Chaves Secretas individuais, ofuscação em Base64 para persistência estática e painel do organizador que nunca revela os pares na tela.
- **Calculadora de Despesas & Rateio Inteligente** separando Comida de Estrutura (Decoração, Vasilhames/Descartáveis e Outros), com cálculo automático de **Cota Completa** e **Cota Sem Comida** e resumo pronto para copiar no WhatsApp.
- **Atmosfera Animada Controlável** com aurora suave, neve/poeira dourada otimizada para mobile e botão **Neve On / Neve Off** no cabeçalho.

---

## Estrutura de Arquivos

```text
natal-teixeira/
├── index.html                  # Estrutura HTML5 semântica (Tailwind, Inter, Playfair Display, Lucide e Open Graph)
├── css/
│   └── style.css               # Tema Natal Noturno Sofisticado, animações de fundo e micro-interações
├── js/
│   └── app.js                  # Lógica completa + constante CONFIGURACAO_SORTEIO_FIXO
├── assets/
│   ├── icons/
│   │   └── favicon.svg         # Favicon natalino da aba do navegador
│   └── images/
│       └── galeria/            # Fotos da galeria (substitua pelas fotos reais da família)
├── render.yaml                 # Configuração pronta para deploy no Render Static Site (headers e cache)
├── robots.txt                  # Impede indexação do site da família nos buscadores
├── .gitignore                  # Bloqueia arquivos sensíveis de backup e pasta temp/ no Git
└── README.md
```

---

## Como Abrir Localmente no Navegador

### Opção 1 — Duplo clique (mais rápido)
1. Abra a pasta do projeto no Explorador de Arquivos.
2. Dê um **duplo clique** em `index.html` para abrir diretamente no navegador.

### Opção 2 — Live Server no VS Code (recomendado durante edições)
1. Abra a pasta `natal-teixeira` no **VS Code**.
2. Instale a extensão **Live Server** (Ritwick Dey).
3. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

---

## Como Publicar o Sorteio Oficial (`CONFIGURACAO_SORTEIO_FIXO`)

Como o sistema não utiliza servidor, o resultado do sorteio é embutido de forma ofuscada no código antes do deploy:

1. Acesse **Amigo Oculto → Painel do Organizador**.
2. Cadastre cada familiar com **Nome** e **Chave Secreta individual** (use as sugestões natalinas ou o botão **Sortear chave**).
3. Clique em **Realizar Sorteio Seguro** — ninguém tira a si mesmo e os pares nunca aparecem na tela.
4. Clique em **Baixar Chaves (.txt)** para guardar o backup em um local privado do seu dispositivo (o `.gitignore` já impede que arquivos de chaves/backup subam para o Git) e envie a chave individual para cada familiar no WhatsApp.
5. Clique em **Copiar String** na caixa **Código para Persistência Estática**.
6. Abra `js/app.js` e cole a string no topo do arquivo:

```js
const CONFIGURACAO_SORTEIO_FIXO = "COLE_AQUI_A_STRING_COPIADA";
```

7. Salve, faça commit/push no repositório e aguarde o redeploy automático.

---

## Como Fazer o Deploy no Render (Static Site)

Você pode publicar gratuitamente no **Render** de duas formas:

### Forma A — Manual (New → Static Site)
1. Suba o repositório para o **GitHub** (verifique que `docs/backup-sorteio.txt` não foi enviado — o `.gitignore` já o bloqueia).
2. No painel do Render, clique em **New + → Static Site** e conecte seu repositório.
3. Preencha exatamente assim:

| Campo no Render | Valor |
| :--- | :--- |
| **Branch** | `main` (ou a branch principal do seu repo) |
| **Root Directory** | *(deixe em branco)* |
| **Build Command** | *(deixe em branco — não há build)* |
| **Publish Directory** | `./` |

4. Clique em **Create Static Site**. Em segundos seu link `https://...onrender.com` estará no ar!

### Forma B — Automática via Blueprint (`render.yaml`)
1. No Render, clique em **New + → Blueprint** e selecione este repositório.
2. O Render lerá automaticamente o arquivo `render.yaml`, configurando `staticPublishPath: ./`, headers de segurança HTTP (`X-Frame-Options`, `X-Content-Type-Options`, `X-Robots-Tag: noindex`) e políticas de cache ideais para atualizações rápidas do sorteio.

---

## Como Trocar as Fotos da Galeria

1. Salve as fotos da família (de preferência em `.jpg` ou `.webp`) dentro de `assets/images/galeria/`.
2. Atualize o array `FOTOS_GALERIA` em `js/app.js` com os caminhos, títulos, anos e descrições.
3. *(Opcional)* Para um preview ainda melhor ao compartilhar o link no WhatsApp, aponte `<meta property="og:image" ...>` em `index.html` para uma foto `.jpg` ou `.png` da família (1200×630 px).
