import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function useWalletCheck() {
  const [wallet, setWallet] = useState<null | { walletAddress: string; walletProvider?: string; omnicomName?: string }>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchWallet() {
      try {
        const res = await fetch('/api/wallet', { method: 'GET' });
        if (!res.ok) throw new Error('No wallet');
        const data = await res.json();
        if (!data.walletAddress) {
          toast.error('Please set your wallet address before withdrawing.');
          router.replace('/account/setwallet');
        } else {
          setWallet(data);
        }
      } catch (e) {
        toast.error('Please set your wallet address before withdrawing.');
        router.replace('/account/setwallet');
      } finally {
        setLoading(false);
      }
    }
    fetchWallet();
  }, [router]);

  return { wallet, loading };
} 