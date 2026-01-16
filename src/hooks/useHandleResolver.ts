import { useState, useCallback } from 'react';

export interface HandleMetadata {
  website?: string;
  twitter?: string;
  bio?: string;
  [key: string]: any;
}

export interface HandleData {
  handle: string;
  resolved_address: string;
  image?: string;
  metadata?: HandleMetadata;
}

export function useHandleResolver() {
  const [isLoading, setIsLoading] = useState(false);
  const [handleData, setHandleData] = useState<HandleData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resolveIpfs = (uri?: string) => {
    if (!uri) return undefined;
    if (uri.startsWith('ipfs://')) {
      return uri.replace('ipfs://', 'https://ipfs.io/ipfs/');
    }
    return uri;
  };

  const resolveHandle = useCallback(async (handleName: string) => {
    setIsLoading(true);
    setError(null);
    setHandleData(null);

    // Normalize handle: remove $ if present
    const normalizedName = handleName.startsWith('$') ? handleName.slice(1) : handleName;

    try {
      const response = await fetch(`https://api.adahandle.com/v1/handles/${normalizedName}`);

      if (response.status === 404) {
        setError('Handle not found.');
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to fetch handle data');
      }

      const data = await response.json();

      setHandleData({
        handle: `$${data.name || normalizedName}`,
        resolved_address: data.resolved_address,
        image: resolveIpfs(data.image),
        metadata: data.metadata
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while resolving the handle.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { resolveHandle, isLoading, handleData, error };
}
