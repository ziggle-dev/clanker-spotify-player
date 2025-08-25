# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-08-25

### Added
- Initial release of Clanker Spotify Player
- Search functionality for Spotify tracks
- Support for authenticated and public API access
- Auto-open feature to launch songs in Spotify app
- Configurable result limits
- Option to display Spotify web URLs
- Comprehensive error handling and user feedback
- Support for both Spotify URIs and web URLs
- Fallback mechanism for opening tracks (app → web browser)

### Features
- Search by song name, artist, or any query
- Display track information (name, artist, album, URI)
- Optional Spotify API authentication for better rate limits
- Automatic opening of first search result
- Configurable number of search results (1-50)

### Technical
- Built with TypeScript and ES modules
- Uses Spotify Web API for searching
- Implements Clanker tool builder pattern
- Includes proper error handling and validation
- Full TypeScript type definitions

[1.0.0]: https://github.com/your-username/clanker-spotify-player/releases/tag/v1.0.0