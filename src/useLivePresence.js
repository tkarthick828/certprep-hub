import { useEffect, useRef, useState } from 'react';
import { supabase } from './supabaseClient';

function getSessionKey() {
  try {
    const key = 'cph_presence_id';
    let id = sessionStorage.getItem(key);
    if (!id) {
      id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      sessionStorage.setItem(key, id);
    }
    return id;
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }
}

export function useLivePresence(selectedCertId) {
  const [totalLive, setTotalLive] = useState(0);
  const [certLiveCounts, setCertLiveCounts] = useState({});
  const channelRef = useRef(null);

  useEffect(() => {
    if (!supabase) return;

    const sessionKey = getSessionKey();
    const channel = supabase.channel('live-learners', {
      config: { presence: { key: sessionKey } },
    });
    channelRef.current = channel;

    const syncPresence = () => {
      const state = channel.presenceState();
      const keys = Object.keys(state);
      const counts = {};
      for (const k of keys) {
        const entries = state[k];
        const latest = Array.isArray(entries) && entries.length > 0 ? entries[entries.length - 1] : null;
        const cid = latest?.certId;
        if (cid && cid !== 'home') {
          counts[cid] = (counts[cid] || 0) + 1;
        }
      }
      setTotalLive(keys.length);
      setCertLiveCounts(counts);
    };

    channel
      .on('presence', { event: 'sync' }, syncPresence)
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({ certId: selectedCertId || 'home' });
        }
      });

    return () => {
      channelRef.current = null;
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    const channel = channelRef.current;
    if (!channel) return;
    channel.track({ certId: selectedCertId || 'home' }).catch(() => {});
  }, [selectedCertId]);

  return { totalLive, certLiveCounts };
}
