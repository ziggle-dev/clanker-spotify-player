# Clanker Spotify Player

A Clanker tool for searching and playing songs on Spotify. Search for any song, artist, or album and open it directly in the Spotify app or web player.

## Features

- 🔍 Search for songs, artists, or albums on Spotify
- 🎵 Get track URIs for playing in Spotify app
- 🚀 Automatically open songs in Spotify
- 🔐 Support for both public and authenticated API access
- 📊 Configurable result limits
- 🌐 Web URL display option

## Installation

```bash
npm install clanker-spotify-player
```

Or use with Clanker CLI:

```bash
clanker install spotify-player
```

## Usage

### Basic Search

Search for a song:

```bash
clanker spotify-player --query "Bohemian Rhapsody Queen"
```

### Auto-Play First Result

Search and automatically open the first result in Spotify:

```bash
clanker spotify-player --query "jazz piano" --openFirst
```

### Show More Results

Display more search results:

```bash
clanker spotify-player --query "taylor swift" --limit 10
```

### Show Web URLs

Include Spotify web URLs in the results:

```bash
clanker spotify-player --query "classical music" --showUrl
```

### Authenticated Access

For better API rate limits, use your Spotify API credentials:

```bash
clanker spotify-player --query "electronic music" \
  --clientId YOUR_CLIENT_ID \
  --clientSecret YOUR_CLIENT_SECRET
```

## Arguments

| Argument | Type | Required | Description |
|----------|------|----------|-------------|
| `query` | string | Yes | The song name, artist, or search query |
| `clientId` | string | No | Spotify API Client ID (for authenticated access) |
| `clientSecret` | string | No | Spotify API Client Secret (for authenticated access) |
| `limit` | number | No | Number of results to display (default: 5, max: 50) |
| `openFirst` | boolean | No | Automatically open the first result (default: false) |
| `showUrl` | boolean | No | Show Spotify web URLs in results (default: false) |

## Getting Spotify API Credentials

While the tool works without credentials using Spotify's public API, you may want to use your own credentials for better rate limits:

1. Visit [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click "Create app"
4. Fill in the app details (name and description)
5. Copy your **Client ID** and **Client Secret**
6. Use them with the `--clientId` and `--clientSecret` arguments

## Examples

### Search for a specific song
```bash
clanker spotify-player --query "Stairway to Heaven Led Zeppelin"
```

### Search for an artist's songs
```bash
clanker spotify-player --query "Beatles" --limit 15
```

### Search and play jazz music
```bash
clanker spotify-player --query "smooth jazz saxophone" --openFirst
```

### Search with authentication
```bash
clanker spotify-player --query "workout playlist" \
  --clientId abc123 \
  --clientSecret xyz789 \
  --limit 20
```

## How It Works

1. **Search**: The tool searches Spotify's API for tracks matching your query
2. **Display**: Shows track information including name, artist, album, and Spotify URI
3. **Open** (optional): If `--openFirst` is used, opens the track in:
   - Spotify desktop app (if installed)
   - Spotify web player (as fallback)

## Using Track URIs

Each search result includes a Spotify URI (e.g., `spotify:track:3z8h0TU7ReDPLIbEnYhWZb`). You can:

- **In Spotify App**: Paste the URI in the search bar
- **Command Line**: Use the URI with other Spotify tools
- **Playlists**: Add tracks to playlists using the URI

## Requirements

- Node.js 16 or higher
- Clanker CLI
- Internet connection
- Spotify account (free or premium)
- Spotify app installed (optional, for auto-play feature)

## Capabilities

This tool requires the following Clanker capabilities:
- `network` - For accessing Spotify API
- `system-execute` - For opening Spotify app

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please open an issue on the [GitHub repository](https://github.com/your-username/clanker-spotify-player).