import { createTool, ToolCategory, ToolCapability } from '@ziggler/clanker';
import axios from 'axios';
import open from 'open';

interface SpotifyToken {
  access_token: string;
  token_type: string;
  expires_in: number;
}

interface SpotifySearchResult {
  tracks?: {
    items: Array<{
      uri: string;
      name: string;
      artists: Array<{ name: string }>;
      album: { name: string };
      external_urls: { spotify: string };
    }>;
  };
}

export default createTool()
  .id('spotify-player')
  .name('Spotify Player')
  .description('Search for songs on Spotify and open them in the Spotify app')
  .category(ToolCategory.Utility)
  .capabilities(ToolCapability.Network, ToolCapability.SystemExecute)
  .tags('spotify', 'music', 'player', 'entertainment', 'api')
  .stringArg('query', 'The song name, artist, or search query', { required: true })
  .stringArg('clientId', 'Spotify API Client ID (optional - uses public API if not provided)', { required: false })
  .stringArg('clientSecret', 'Spotify API Client Secret (optional - uses public API if not provided)', { required: false })
  .numberArg('limit', 'Number of results to display (default: 5)', { required: false, defaultValue: 5 })
  .booleanArg('openFirst', 'Automatically open the first result', { required: false, defaultValue: false })
  .booleanArg('showUrl', 'Show Spotify URLs in results', { required: false, defaultValue: false })
  .execute(async (args, context) => {
    const { query, clientId, clientSecret, limit = 5, openFirst = false, showUrl = false } = args;

    try {
      let accessToken: string | null = null;

      // If credentials are provided, get an access token
      if (clientId && clientSecret) {
        context.print('Authenticating with Spotify API...');
        
        const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
        
        try {
          const tokenResponse = await axios.post<SpotifyToken>(
            'https://accounts.spotify.com/api/token',
            'grant_type=client_credentials',
            {
              headers: {
                'Authorization': `Basic ${credentials}`,
                'Content-Type': 'application/x-www-form-urlencoded'
              }
            }
          );
          
          accessToken = tokenResponse.data.access_token;
        } catch (error: any) {
          return {
            success: false,
            output: `Failed to authenticate with Spotify API: ${error.response?.data?.error_description || error.message}`
          };
        }
      }

      context.print(`Searching for: "${query}"...`);

      // Search for tracks
      const searchUrl = 'https://api.spotify.com/v1/search';
      const searchParams = {
        q: query,
        type: 'track',
        limit: Math.min(limit, 50)
      };

      const headers: any = {};
      if (accessToken) {
        headers['Authorization'] = `Bearer ${accessToken}`;
      }

      let searchResponse: SpotifySearchResult;
      
      try {
        const response = await axios.get<SpotifySearchResult>(searchUrl, {
          params: searchParams,
          headers
        });
        searchResponse = response.data;
      } catch (error: any) {
        if (error.response?.status === 401 && !accessToken) {
          return {
            success: false,
            output: 'Spotify API requires authentication. Please provide clientId and clientSecret arguments.\n\n' +
                   'To get credentials:\n' +
                   '1. Visit https://developer.spotify.com/dashboard\n' +
                   '2. Create a new app\n' +
                   '3. Copy your Client ID and Client Secret\n' +
                   '4. Use them with --clientId and --clientSecret arguments'
          };
        }
        
        return {
          success: false,
          output: `Failed to search Spotify: ${error.response?.data?.error?.message || error.message}`
        };
      }

      const tracks = searchResponse.tracks?.items || [];

      if (tracks.length === 0) {
        return {
          success: false,
          output: `No tracks found for query: "${query}"`
        };
      }

      // Format results
      let output = `Found ${tracks.length} track${tracks.length !== 1 ? 's' : ''}:\n\n`;
      
      tracks.forEach((track, index) => {
        const artists = track.artists.map(a => a.name).join(', ');
        output += `${index + 1}. ${track.name}\n`;
        output += `   Artist: ${artists}\n`;
        output += `   Album: ${track.album.name}\n`;
        output += `   URI: ${track.uri}\n`;
        
        if (showUrl) {
          output += `   URL: ${track.external_urls.spotify}\n`;
        }
        
        if (index < tracks.length - 1) {
          output += '\n';
        }
      });

      // Open the first result if requested
      if (openFirst && tracks.length > 0) {
        const firstTrack = tracks[0];
        const spotifyUri = firstTrack.uri;
        
        output += `\nOpening "${firstTrack.name}" by ${firstTrack.artists[0].name} in Spotify...`;
        
        try {
          // Try to open with Spotify URI (opens in app if installed)
          await open(spotifyUri);
          output += '\n✓ Opened in Spotify app';
        } catch (error) {
          // Fallback to web URL
          try {
            await open(firstTrack.external_urls.spotify);
            output += '\n✓ Opened in web browser';
          } catch (webError) {
            output += '\n✗ Failed to open Spotify. Please copy the URI and paste it in Spotify.';
          }
        }
      } else if (!openFirst && tracks.length > 0) {
        output += '\n\nTo play a track, copy its URI and:\n';
        output += '• Paste in Spotify search bar, or\n';
        output += '• Use --openFirst flag to auto-open the first result';
      }

      return {
        success: true,
        output
      };

    } catch (error: any) {
      return {
        success: false,
        output: `An unexpected error occurred: ${error.message}`
      };
    }
  })
  .examples([
    {
      args: { query: 'Bohemian Rhapsody Queen' },
      description: 'Search for Bohemian Rhapsody by Queen'
    },
    {
      args: { query: 'taylor swift', limit: 10 },
      description: 'Search for Taylor Swift songs, show 10 results'
    },
    {
      args: { query: 'jazz piano', openFirst: true },
      description: 'Search for jazz piano and open the first result'
    },
    {
      args: { 
        query: 'classical music',
        clientId: 'your_client_id',
        clientSecret: 'your_client_secret'
      },
      description: 'Search using authenticated API access'
    }
  ])
  .build();