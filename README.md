# 🚫 FocusBlock – Bloqueador Inteligente de Distrações

O **FocusBlock** é uma extensão para o Google Chrome desenvolvida para ajudar os usuários a manterem o foco, bloqueando sites distrativos durante horários definidos. Projetada com foco em **privacidade (Privacy-by-Design)** e **segurança**, ela conta com proteção anti-sabotagem e estatísticas em tempo real.

---

## 🚀 ✨ Funcionalidades Principais

* ⏱️ **Controle de Tempo:** Definição flexível de horários de bloqueio (suporta horários que cruzam a meia-noite).
* 🚫 **Bloqueio Personalizado:** Adicione ou remova sites da sua lista negra.
* 🔐 **Proteção Anti-Sabotagem:** Configure uma senha para proteger as configurações, evitando que você mesmo desative a extensão em momentos de distração (utiliza criptografia SHA-256).
* 📊 **Dashboard de Estatísticas:** Página dedicada (`stats.html`) mostrando quantidade de acessos bloqueados, sites mais frequentes e tempo economizado.
* 🌍 **Internacionalização (i18n):** Suporte nativo para 3 idiomas (Português, Inglês e Espanhol).
* 🎨 **Temas:** Interface moderna com suporte para Modo Claro e Modo Escuro.

---

## 🛡️ 🔒 Segurança e Privacidade

Este projeto foi construído pensando na segurança e privacidade do usuário:

* **Privacy-by-Design:** Todos os dados de navegação, sites bloqueados e estatísticas são salvos **localmente** no seu navegador (`chrome.storage.sync`). A extensão não se comunica com bancos de dados externos nem rastreia você.
* **Criptografia de Senha:** A senha de bloqueio das configurações não é salva em texto puro. Utiliza a Web Crypto API (`crypto.subtle`) para gerar e armazenar apenas um Hash SHA-256 da senha.
* **Manifest V3:** Desenvolvida sob as estritas diretrizes de segurança (Content Security Policy) do Chrome Manifest V3.

---

## 🧠 🛠️ Tecnologias Utilizadas

* **JavaScript (Vanilla)**
* **HTML5 & CSS3**
* **Web Crypto API** (Criptografia SHA-256)
* **Chrome Extension API** (Manifest V3, `chrome.storage`, `chrome.webNavigation`, `chrome.tabs`)

---

## 📁 📦 Estrutura do Projeto

```text
FocusBlock/
│
├── assets/          # Ícones, imagens e estilos visuais
├── background.js    # Service Worker: Lógica principal de interceptação e bloqueio
├── popup.html       # Interface principal da extensão (Dashboard)
├── popup.js         # Lógica da interface, i18n, e manipulação de senhas
├── stats.html       # Página de estatísticas
├── stats.js         # Lógica de renderização de gráficos
├── blocked.html     # Tela de alerta quando um site é barrado
├── manifest.json    # Configurações e permissões da extensão (Manifest V3)
├── style.css        # Estilização global e modos Claro/Escuro
```

---

## 🚀 ▶️ Como Instalar e Testar

1. Clone este repositório:
   ```bash
   git clone https://github.com/seu-usuario/focusblock.git
   ```

2. Abra o Google Chrome e acesse:
   ```text
   chrome://extensions/
   ```

3. Ative o **Modo do Desenvolvedor** (canto superior direito).
4. Clique em **"Carregar sem compactação"** (Load unpacked).
5. Selecione a pasta onde você clonou o repositório.
6. Pronto! O ícone do FocusBlock aparecerá na sua barra de extensões.

---

## 🎯 💡 Objetivo do Projeto

Este projeto foi desenvolvido como parte de um portfólio pessoal para demonstrar habilidades avançadas em JavaScript, manipulação de APIs nativas do navegador e boas práticas de segurança e arquitetura (Service Workers, i18n e Criptografia no lado do cliente).

---

## 📸 🖼️ Preview
<img width="332" height="381" alt="image" src="https://github.com/user-attachments/assets/b42030b6-79ea-4cf4-bac9-22ff3314028a" />
<img width="330" height="568" alt="image" src="https://github.com/user-attachments/assets/59121df5-7f9a-4125-aa22-0b216ae4ab1f" />
<img width="873" height="480" alt="image" src="https://github.com/user-attachments/assets/5b82fc59-0ffe-45af-b501-574125ac77a5" />

---

## 📌 📈 Melhorias Futuras

* 📊 Gráficos interativos (ex: Chart.js) para as estatísticas.
* ☁️ Sincronização opcional na nuvem.
* 🤖 Sugestão inteligente de bloqueios de distrações.

---

## 👨‍💻 Autor

Desenvolvido por **Thiago Gomes**

---

## 📄 Licença

Este projeto está sob a licença MIT.
