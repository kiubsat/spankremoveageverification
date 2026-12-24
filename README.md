2. Abra o painel do Tampermonkey → **Create a new script...**
3. **Não** cole o código ainda. Em vez disso, no painel do Tampermonkey, vá em **Utilities** → **Import from URL** (ou "Install from URL").
4. Cole a URL Raw e clique em **Install**.
5. Confirme a instalação.

> Se o Tampermonkey não tiver a opção "Import from URL", use a Opção B.

#### ✅ Opção B — Instalação manual (sempre funciona)

1. Abra o arquivo `spankbang-cleaner.user.js` no GitHub e clique em **Raw**.
2. Selecione todo o código (`Ctrl + A`) e copie (`Ctrl + C`).
3. Clique no ícone do Tampermonkey → **Create a new script...**
4. Apague todo o conteúdo padrão do editor.
5. Cole o código copiado.
6. Salve com `Ctrl + S`.
7. Recarregue a página do site.

#### ✅ Opção C — Instalação via link (quando funciona)

Alguns navegadores/Tampermonkey abrem a tela de instalação se você acessar a URL Raw diretamente. Se funcionar, clique em **Install** na tela que aparecer. Se abrir o código como texto, use a Opção B.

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
| Link de instalação abre o código como texto | Tampermonkey não interceptou a URL | Use a Opção B (instalação manual) |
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
