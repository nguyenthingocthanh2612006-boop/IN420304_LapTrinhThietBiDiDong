import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

export interface Coords {
  latitude: number;
  longitude: number;
}

export default function useUserLocation() {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [status, setStatus] = useState<'loading' | 'granted' | 'denied'>('loading');

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const { status: permission } = await Location.requestForegroundPermissionsAsync();
        if (permission !== 'granted') {
          if (alive) setStatus('denied');
          return;
        }
        
        const pos = await Location.getCurrentPositionAsync({});
        if (alive) {
          setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
          setStatus('granted');
        }
        
      } catch (e) {
        if (alive) setStatus('denied');
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  return { coords, status };
}
