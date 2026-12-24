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

- **Opera**: [Tampermonkey no Opera Addons](https://addons.opera.com/pt-br/extensions/details/tampermonkey-beta/)
- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Firefox**: [Firefox Add-ons](https://addons.mozilla.org/pt-BR/firefox/addon/tampermonkey/)
- **Edge**: [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)

### 2. Ative as permissões (obrigatório no Opera e Chromium recentes)

O Opera/Chrome exige permissão explícita para executar userscripts:

1. Digite `opera://extensions` (ou `chrome://extensions`) na barra de endereços.
2. Ative o **Modo do desenvolvedor** (canto superior direito).
3. Clique em **Detalhes** no Tampermonkey.
4. Ative:
   - ✅ **Allow User Scripts** / **Permitir scripts do usuário**
   - ✅ **Site Access** → **On all sites** (ou pelo menos no domínio do site)
5. **Reinicie completamente o navegador** (feche todas as janelas e abra de novo).

### 3. Instale o script

**Opção A — Instalação com um clique (recomendado):**

Clique no link abaixo — o Tampermonkey abrirá a tela de instalação automaticamente:

👉 [**Instalar Spankbang Cleaner**](https://raw.githubusercontent.com/SEU_USUARIO/SEU_REPO/main/spankbang-cleaner.user.js)

**Opção B — Instalação manual:**

1. Clique no ícone do Tampermonkey → **Create a new script...**
2. Apague todo o conteúdo padrão.
3. Cole o código do arquivo `spankbang-cleaner.user.js`.
4. Salve com `Ctrl + S`.
5. Recarregue a página do site.

### 4. Verifique se está ativo

1. Abra o site.
2. Clique no ícone do Tampermonkey.
3. O script **Spankbang Cleaner** deve aparecer com o interruptor **ativado** (verde).
4. Se aparecer "Tampermonkey has no access to this page", volte ao passo 2 e revise as permissões.

---

## 🛠️ Solução de problemas

| Problema | Causa provável | Solução |
|---|---|---|
| Script não aparece no painel | Permissão bloqueada | Ative **Allow User Scripts** em `opera://extensions` |
| "Tampermonkey has no access to this page" | Acesso ao site restrito | Defina **Site Access → On all sites** |
| Página lenta ao carregar | `MutationObserver` muito agressivo | Use a versão otimizada (debounce) do script |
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
