# 🎬 Netflix Clone

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge\&logo=git\&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Online-success?style=for-the-badge)

Projeto desenvolvido para fins de estudo e portfólio, inspirado na experiência da Netflix. O objetivo foi aplicar conceitos modernos de desenvolvimento Front-end utilizando HTML, CSS e JavaScript puro, simulando funcionalidades reais de uma plataforma de streaming.

## 🚀 Demonstração

🔗 Projeto Online:
https://ileekhan.github.io/SiteLoginNetflix/

## 📸 Telas

### Página inicial
![Página inicial com chamada para cadastro](assets/screenshots/01-inicio.jpg)

### Login
Entrada por e-mail, usuário ou CPF, com "Lembrar de mim" e mostrar/ocultar senha.

![Tela de login](assets/screenshots/02-login.jpg)

### Criar conta (+18, CPF, e-mail e celular)
Validação em tempo real: idade mínima de 18 anos, CPF com dígitos verificadores, e-mail, celular com DDD e força da senha.

![Cadastro com validação dos campos](assets/screenshots/03-cadastro-validacao.jpg)

### Recuperar conta
Fluxo em 3 etapas: identificação, código de 6 dígitos (simulado) e nova senha.

![Recuperação de conta com código de verificação](assets/screenshots/04-recuperar-conta.jpg)

### Seleção de perfis
![Quem está assistindo?](assets/screenshots/05-perfis.jpg)

### Gerenciar perfis
Adicione até 5 perfis, edite nome, ícone, cor e perfil infantil, ou exclua perfis (o perfil principal da conta não pode ser excluído).

![Modo gerenciar perfis](assets/screenshots/05b-gerenciar-perfis.jpg)

![Editar perfil](assets/screenshots/05c-editar-perfil.jpg)

### Dashboard
Banner rotativo com destaque, Top 10 e classificação indicativa.

![Dashboard com banner em destaque](assets/screenshots/06-dashboard.jpg)

### Catálogo
Linhas de títulos, Top 10 com números grandes e prévia ao passar o mouse.

![Catálogo com prévia do card](assets/screenshots/07-catalogo-hover.jpg)

### Detalhes do título
![Janela de detalhes com elenco, gêneros e títulos semelhantes](assets/screenshots/08-detalhes.jpg)

### Busca
![Busca por gênero](assets/screenshots/09-busca.jpg)

### Celular
<p>
  <img src="assets/screenshots/10-celular-dashboard.jpg" alt="Dashboard no celular" width="280">
  &nbsp;&nbsp;
  <img src="assets/screenshots/11-celular-login.jpg" alt="Login no celular" width="280">
</p>

## 📋 Funcionalidades

* Login por e-mail, nome de usuário ou CPF, com "Lembrar de mim" e bloqueio temporário após 5 tentativas erradas
* Cadastro com regra de **+18 anos**, validação de **CPF** (dígitos verificadores), **e-mail**, **celular com DDD**, nome de usuário único e medidor de força da senha
* Recuperação de conta em 3 etapas: identificação (e-mail/CPF + data de nascimento), código de 6 dígitos (simulado) e nova senha
* Senhas salvas com hash SHA-256 + salt (contas antigas são migradas automaticamente no login)
* Seleção de Perfis, com troca de perfil pelo menu do avatar
* Gerenciar perfis: adicionar (até 5), editar nome, ícone, cor e perfil infantil, e excluir (com confirmação e limpeza da Minha Lista/histórico do perfil)
* Banner (billboard) rotativo com indicadores, selo Top 10 e classificação indicativa
* Catálogo com 13 títulos (8 séries e 5 filmes) em linhas: Continuar assistindo (com barra de progresso), Top 10, Em Alta, Minha Lista, Séries, Filmes, gêneros, Para assistir em família e Assistidos Recentemente
* Perfil infantil mostra apenas títulos livres ou para até 12 anos
* Cards com prévia ao passar o mouse (assistir, Minha Lista, gostei, detalhes)
* Modal de detalhes com elenco, gêneros e títulos semelhantes
* Navegação por Séries, Filmes, Bombando e Minha Lista
* Busca em tempo real por título, gênero, elenco ou ano
* Minha Lista, curtidas e histórico salvos por usuário e por perfil
* Reprodução de vídeos (trailers do YouTube)
* Modo escuro/claro, layout responsivo e imagens otimizadas para carregar mais rápido
* Persistência de dados com LocalStorage (nenhum dado é enviado para servidor)

## 🛠 Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (ES6+)
* LocalStorage
* Git
* GitHub

## 📂 Estrutura do Projeto

SiteLoginNetflix/

├── assets/

├── CSS/

├── Js/   (common.js com funções compartilhadas)

├── index.html

├── login.html

├── profiles.html

├── dashboard.html

├── player.html

└── README.md

## 💡 Conceitos Aplicados

* Manipulação do DOM
* Eventos JavaScript
* Responsividade
* Flexbox
* CSS Grid
* Organização Modular
* Persistência de Dados
* Boas Práticas de Estruturação
* Controle de Versão com Git

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido para demonstrar habilidades em desenvolvimento Front-end, resolução de problemas, organização de código e construção de interfaces inspiradas em aplicações reais.

## 📈 Melhorias Futuras

* Integração com API de Filmes
* Sistema de Favoritos Avançado
* Categorias Dinâmicas
* Reprodução com Vídeos Locais
* Sistema de Avaliações
* Infinite Scroll

## 👨‍💻 Autor

Francis Diel Fraga (Leekhan)

Estudante de Análise e Desenvolvimento de Sistemas.

Em busca de oportunidades de Estágio e Desenvolvedor Júnior.

LinkedIn: (adicione seu LinkedIn)

GitHub: https://github.com/iLeekhan