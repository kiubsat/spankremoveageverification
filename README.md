# 🧹 Spankbang Cleaner (Userscript)

Userscript para **Tampermonkey** que limpa a experiência de navegação:

- ❌ Remove modais de verificação de idade e cadastro (`#advanced-adv`, `#register-age-verification`, etc.)
- 🔓 Destrava o scroll da página (`overflow-hidden`, `body.fixed`)
- 🚫 Remove a camada `#safety-blur`
- 🌫️ Remove todos os blurs de thumbnails, imagens e vídeos
- 🔄 Reaplica automaticamente via `MutationObserver` sempre que o site tentar injetar os elementos de novo

---

## 📦 Instalação

### 1. Instale o Tampermonkey no seu navegador

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Opera**: [Opera Addons](https://addons.opera.com/pt-br/extensions/details/tampermonkey-beta/)
- **Brave**: [Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) (Brave usa a Chrome Web Store)
- **Firefox**: [Firefox Add-ons](https://addons.mozilla.org/pt-BR/firefox/addon/tampermonkey/)
- **Edge**: [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)

---

### 2. Libere "Allow User Scripts" (obrigatório em navegadores Chromium recentes)

Versões recentes de Chrome, Opera e Brave (baseados em Chromium) exigem que você permita explicitamente a execução de userscripts. Sem isso, o Tampermonkey mostra **"Tampermonkey has no access to this page"** e o script não roda.

#### 🔵 Chrome

1. Digite `chrome://extensions` na barra de endereços e pressione Enter.
2. No canto superior direito, ative o **Modo do desenvolvedor** (Developer mode).
3. Localize o **Tampermonkey** e clique em **Detalhes** (Details).
4. Role até a seção de permissões e ative:
   - ✅ **Allow User Scripts** (Permitir scripts do usuário)
   - ✅ **Site access** → **On all sites** (Em todos os sites)
5. **Feche completamente o Chrome** (todas as janelas) e abra novamente.
6. Recarregue a página do site.

> Se a opção **Allow User Scripts** não aparecer, atualize o Tampermonkey para a versão mais recente e/ou atualize o Chrome.

#### 🔴 Opera

1. Digite `opera://extensions` na barra de endereços e pressione Enter.
2. Ative o **Modo do desenvolvedor** (canto superior direito).
3. Clique em **Detalhes** no Tampermonkey.
4. Ative:
   - ✅ **Allow User Scripts** (Permitir scripts do usuário)
   - ✅ **Site access** → **On all sites**
5. **Reinicie completamente o Opera** (feche todas as janelas e reabra).
6. Recarregue a página.

#### 🦁 Brave

1. Digite `brave://extensions` na barra de endereços e pressione Enter.
2. Ative o **Modo do desenvolvedor** (canto superior direito).
3. Clique em **Detalhes** no Tampermonkey.
4. Ative:
   - ✅ **Allow User Scripts** (Permitir scripts do usuário)
   - ✅ **Site access** → **On all sites**
5. **Feche completamente o Brave** e abra novamente.
6. Recarregue a página.

> **Dica geral:** se a opção "Allow User Scripts" não existir na sua versão, verifique se o Tampermonkey está atualizado e se o navegador está na versão mais recente. Em alguns casos, é necessário reinstalar a extensão após ativar o Modo do desenvolvedor.

---

### 3. Instale o script (método manual)

1. Neste repositório, abra o arquivo **`spankbang-cleaner.user.js`**.
2. Clique no botão **Raw** (canto superior direito do arquivo) para ver o código puro.
3. Selecione todo o código (`Ctrl + A`) e copie (`Ctrl + C`).
4. Clique no ícone do **Tampermonkey** no seu navegador e escolha **Create a new script...** (Criar um novo script).
5. Apague todo o conteúdo padrão que aparece no editor.
6. Cole o código copiado (`Ctrl + V`).
7. Salve com `Ctrl + S`.
8. Recarregue a página do site.

---

### 4. Verifique se está ativo

1. Abra o site.
2. Clique no ícone do Tampermonkey.
3. O script **Spankbang Cleaner** deve aparecer com o interruptor **ativado** (verde).
4. Se aparecer **"Tampermonkey has no access to this page"**, volte ao passo 2 e revise as permissões de "Allow User Scripts" e "Site access".

---

## 🛠️ Solução de problemas

| Problema | Causa provável | Solução |
|---|---|---|
| "Tampermonkey has no access to this page" | Permissão bloqueada | Ative **Allow User Scripts** e **Site access → On all sites** |
| Script não aparece no painel | Extensão sem permissão | Revise `chrome://extensions`, `opera://extensions` ou `brave://extensions` |
| Página lenta ao carregar | `MutationObserver` muito agressivo | Use a versão otimizada com debounce |
| `#safety-blur` continua aparecendo | Script desatualizado | Incremente `@version` e atualize no Tampermonkey |
| Thumbnails ainda borrados | Blur aplicado na imagem/overlay | Inspecione o elemento e adicione o seletor à lista |
| Script não atualiza | Cache do Tampermonkey | Painel → **Check for updates** |

---

## 🔄 Atualizações

O Tampermonkey verifica atualizações automaticamente. Para forçar:

1. Abra o painel do Tampermonkey.
2. Clique em **Check for updates** (ou **Utilities → Check for updates**).

> Sempre que alterar o script no GitHub, incremente a linha `@version` no cabeçalho (ex.: `1.2` → `1.3`).

---

## ⚙️ Personalização

No cabeçalho do script, ajuste o `@match` para rodar **apenas no domínio desejado** (melhora a performance e evita rodar em todos os sites):

```javascript
// @match        *://*.spankbang.com/*
```

Para adicionar novos seletores de remoção, edite o array `SELECTORS_TO_REMOVE`:

```javascript
const SELECTORS_TO_REMOVE = [
    '#advanced-adv',
    '#register-age-verification',
    '#safety-blur',
    // adicione novos seletores aqui
];
```

---

## 📄 Licença

MIT — use, modifique e compartilhe à vontade.
