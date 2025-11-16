import { useRouter } from 'expo-router';
import { useEffect } from 'react';

export default function RedirectOldProfile() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/(tabs)/profile');
  }, [router]);
  return null;
}