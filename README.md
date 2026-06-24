# 🎌 AniHD 2.0.0

Servidor de streaming de animes para rede local. Acede aos teus animes em qualquer dispositivo da tua rede sem depender de plataformas externas.

## ✨ Funcionalidades

- 📺 **Streaming em tempo real** com suporte a Range requests
- 📥 **Download de episódios** com limite por IP e total simultâneo
- 🖼️ **Banners automáticos** otimizados com Sharp (WebP)
- 🎞️ **Thumbnails automáticas** geradas por FFmpeg via script dedicado
- ⚡ **Cache em memória** com TTL de 30 minutos
- 📂 **Leitura automática** de pastas e subpastas do Armazenamento
- 🔍 **Pesquisa de animes** integrada
- 📋 **Sistema de pedidos** para sugerir novos animes
- 🗂️ **Suporte a temporadas** e múltiplos formatos (MP4, MKV)
- 🏷️ **Metadados por anime** via `info.json` com sinopse, categorias, status e ano

## 🛠️ Tecnologias

| Tecnologia | Uso                          |
| ---------- | ---------------------------- |
| Node.js    | Runtime                      |
| Express 5  | Servidor HTTP                |
| FFmpeg     | Geração de thumbnails        |
| Sharp      | Processamento de banners     |
| PM2        | Gestão de processos          |
| Chalk      | Logs coloridos               |
| Dotenv     | Variáveis de ambiente        |

## 📁 Estrutura do HD

O servidor lê automaticamente a estrutura de pastas do teu HD:

```
Animes - HD/
├── Anime A/
│   ├── info.json
│   ├── capa.jpg
│   ├── Temporada 1/
│   |   ├── capa.jpg
│   │   ├── EP01.mp4
│   │   └── EP02.mp4
│   └── Temporada 2/
│       └── EP01.mkv
├── Anime B/
│   ├── info.json
│   ├── capa.png
│   └── EP01.mp4
└── Filmes/               ← pasta de categoria
    ├── info.json
    ├── Filme A/
    │   ├── capa.jpg
    │   └── filme.mp4
    └── Filme B/
        ├── capa.jpg
        └── filme.mp4
```

## 📁 Estrutura do Projecto

```
AniHD/
├── views/                ← páginas HTML
│   ├── index.html
│   ├── anime.html
│   ├── player.html
│   ├── search.html
│   ├── catalog.html
│   └── releases.html
├── public/               ← assets estáticos (CSS, JS, ícones)
├── banners/              ← imagens de banner
├── thumbs/               ← thumbnails geradas pelo script
│   └── Anime A/
│       ├── Temporada 1/
│       │   ├── EP01.webp
│       │   └── EP02.webp
│       └── EP01.webp
├── database/
│   └── database.json     ← pedidos de animes
├── .env
├── ecosystem.config.cjs
├── nodemon.json
├── package.json
├── config.json
├── gerar-thumbs.js       ← script de geração de thumbnails
└── server.js
```

## 📄 info.json

Cada pasta deve ter um `info.json` com os metadados do anime:

```json
{
  "categorias": ["Ação", "Aventura"],
  "sinopse": "Sinopse geral do anime...",
  "status": "em curso",
  "year": "2024",
  "seasons": {
    "Temporada 1": {
      "sinopse": "Sinopse específica da temporada 1...",
      "status": "completo",
      "year": "2023"
    },
    "Temporada 2": {
      "status": "em curso"
    },
    "Temporada 3": {
      "status": "a expirar"
    }
  }
}
```

**Valores de status:** `completo` · `em breve` · `download` · `a expirar`

Se uma season não tiver `sinopse`, `status` ou `year` herda automaticamente os valores da raiz.

## ⚙️ Configuração

Cria um ficheiro `.env` na raiz do projecto:

```env
HOST="0.0.0.0"
PORT=5000
```
Cria um ficheiro `config.json` na raiz do projecto:

```json
{
  "titulo": "AniHD",
  "path": "Rota dos arquivos"
}
```
## 🔧 Requisitos

- **Node.js** v20+
- **FFmpeg** instalado e disponível no PATH

```bash
# Windows
winget install Gyan.FFmpeg

# Ubuntu/Debian
sudo apt install ffmpeg
```

## 🚀 Instalação

```bash
# Clona o repositório
git clone https://github.com/AiroScript95/Anihd.git
cd Anihd

# Instala as dependências
npm install

# Gera as thumbnails (primeira vez ou quando adicionas conteúdo)
npm run th

# Inicia com PM2
npm start

# Ou em modo desenvolvimento
npm run dev
```

## 🖥️ Scripts disponíveis

| Comando             | Descrição                                      |
| ------------------- | ---------------------------------------------- |
| `npm start`         | Inicia o servidor com PM2                      |
| `npm run dev`       | Inicia em modo desenvolvimento com nodemon     |
| `npm run stop`      | Para o servidor PM2                            |
| `npm run rst`       | Reinicia o servidor PM2                        |
| `npm run logs`      | Mostra os logs do PM2 em tempo real            |
| `npm run th`        | Gera thumbnails em falta para todos os vídeos  |

## 📡 Acesso na rede local

Após iniciar o servidor abre no browser:

```
http://IP-DO-SERVIDOR:5000
http://NOME-DO-PC:5000      ← via nome do PC na rede local (requer mDNS)
```

Todos os dispositivos na mesma rede Wi-Fi ou LAN podem aceder.

## 🔌 API

### Páginas

| Endpoint                    | Descrição                        |
| --------------------------- | -------------------------------- |
| `GET /`                     | Página inicial                   |
| `GET /search`               | Pesquisa de animes               |
| `GET /catalog`              | Catálogo completo                |
| `GET /releases`             | Lançamentos recentes             |
| `GET /requests`             | Página de pedidos                |
| `GET /anime/:nome`          | Página de um anime               |
| `GET /anime/:season/:nome`  | Página de anime numa temporada   |
| `GET /watch/:nome`          | Player de um episódio            |
| `GET /watch/:season/:nome`  | Player de episódio com temporada |

### Dados

| Endpoint                           | Descrição                            |
| ---------------------------------- | ------------------------------------ |
| `GET /videos`                      | Lista todos os animes e episódios    |
| `GET /api/anime/:nome`             | Episódios e thumbs de um anime       |
| `GET /api/anime/:season/:nome`     | Episódios de anime numa temporada    |
| `GET /api/config`                  | Configuração do servidor             |
| `GET /api/banners`                 | Lista de banners disponíveis         |
| `GET /get-pedidos`                 | Lista de pedidos submetidos          |
| `GET /feedback`                    | Submete um pedido de anime           |

### Media

| Endpoint                                    | Descrição                         |
| ------------------------------------------- | --------------------------------- |
| `GET /stream/:anime/:ep`                    | Streaming de um episódio          |
| `GET /stream/:anime/:season/:ep`            | Streaming com season              |
| `GET /api/download/:anime/:ep`              | Download de um episódio           |
| `GET /api/download/:anime/:season/:ep`      | Download com season               |
| `GET /banner/:ficheiro`                     | Banner otimizado em WebP          |
| `GET /img/:anime`                           | Imagem de capa do anime           |
| `GET /img/:anime/:season`                   | Imagem de capa da temporada       |
| `GET /thumbs/:anime/:ep.webp`               | Thumbnail de episódio             |
| `GET /thumbs/:anime/:season/:ep.webp`       | Thumbnail de episódio com season  |

## 🎞️ Thumbnails

As thumbnails são geradas pelo script `gerar-thumbs.js` — corre separadamente do servidor para não interferir com o PM2.

```bash
npm run th
```

O script percorre todos os vídeos, salta os que já têm thumbnail e mostra o progresso em tempo real. Corre sempre que adicionares conteúdo novo ao HD.

**Prioridade de geração:**
1. Tenta extrair thumbnail embutida nos metadados do vídeo (comum em MKV)
2. Se não existir, captura um frame do vídeo

As thumbs são guardadas em `thumbs/` e servidas estaticamente pelo servidor.

## 📸 Screenshots
### Home
![Home](docs/screenshot1.png)
### Catalogo
![Catálogo](docs/screenshot2.png)
### Pesquisa
![Pesquisa](docs/screenshot3.png)
### Lançamento
![Lançamentos](docs/screenshot4.png)
### Player
![Player](docs/screenshot5.png)
### Anime
![Anime](docs/screenshot6.png)
### Sem armazenamento
![Sem armazenamento](docs/screenshot7.png)

## 📜 Licença

Projecto pessoal para uso privado em rede local.
