import { useEffect, useState } from "react";
import { toast } from "sonner";
import pako from "pako";

interface WheelState {
  entries: string;
  removeWinner: boolean;
  backgroundImage: string | null;
}

const STORAGE_KEY = "wheel-of-names-state";

export const useWheelState = () => {
  const [entriesText, setEntriesText] = useState("");
  const [removeWinner, setRemoveWinner] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);

  // ======== Helpers Base64 URL-safe ========
  const base64UrlEncode = (data: Uint8Array) => {
    let str = '';
    for (let i = 0; i < data.length; i++) str += String.fromCharCode(data[i]);
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };

  const base64UrlDecode = (str: string) => {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    const binary = atob(str);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  };

  // ======== LocalStorage ========
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const state: WheelState = JSON.parse(saved);
        setEntriesText(state.entries || "");
        setRemoveWinner(state.removeWinner || false);
        setBackgroundImage(state.backgroundImage || null);
      } catch (e) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    const state: WheelState = { entries: entriesText, removeWinner, backgroundImage };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [entriesText, removeWinner, backgroundImage]);

  // ======== Load from URL ========
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    try {
      const compressed = base64UrlDecode(decodeURIComponent(hash));
      const json = pako.inflate(compressed, { to: 'string' });
      const state: WheelState = JSON.parse(json);
      setEntriesText(state.entries || "");
      setRemoveWinner(state.removeWinner || false);
      setBackgroundImage(state.backgroundImage || null);
      toast.success("Wheel loaded from URL");
    } catch (e) {
      toast.error("Invalid share link");
    }
  }, []);

  // ======== Share URL ========
const shareUrl = () => {
  // توليد ID قصير
  const id = Math.random().toString(36).substring(2, 8);
  
  localStorage.setItem(`wheel-${id}`, JSON.stringify({
    entries: entriesText,
    removeWinner,
    backgroundImage
  }));

  const url = `${window.location.origin}${window.location.pathname}#${id}`;
  navigator.clipboard.writeText(url)
    .then(() => toast.success("Share link copied!"))
    .catch(() => toast.error("Failed to copy link"));
};

useEffect(() => {
  const id = window.location.hash.slice(1);
  if (!id) return;
  
  const saved = localStorage.getItem(`wheel-${id}`);
  if (saved) {
    const state: WheelState = JSON.parse(saved);
    setEntriesText(state.entries || "");
    setRemoveWinner(state.removeWinner || false);
    setBackgroundImage(state.backgroundImage || null);
    toast.success("Wheel loaded from share link!");
  }
}, []);


  // ======== باقي الوظائف ========
  const exportAsText = () => {
    const blob = new Blob([entriesText], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `wheel-entries-${Date.now()}.txt`;
    a.click();
    toast.success("Entries downloaded");
  };

  const exportAsJson = () => {
    const state: WheelState = { entries: entriesText, removeWinner, backgroundImage };
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `wheel-config-${Date.now()}.json`;
    a.click();
    toast.success("Configuration downloaded");
  };

  const importFromFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (file.name.endsWith(".json")) {
        try {
          const state: WheelState = JSON.parse(content);
          setEntriesText(state.entries || "");
          setRemoveWinner(state.removeWinner || false);
          setBackgroundImage(state.backgroundImage || null);
          toast.success("Configuration imported");
        } catch {
          toast.error("Invalid JSON file");
        }
      } else {
        setEntriesText(content);
        toast.success("Entries imported");
      }
    };
    reader.readAsText(file);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(entriesText).then(() => toast.success("Entries copied")).catch(() => toast.error("Failed"));
  };

  const shuffleEntries = () => {
    const entries = entriesText.split("\n").filter(e => e.trim());
    for (let i = entries.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [entries[i], entries[j]] = [entries[j], entries[i]];
    }
    setEntriesText(entries.join("\n"));
    toast.success("Entries shuffled");
  };

  const sortEntries = () => {
    const entries = entriesText.split("\n").filter(e => e.trim());
    entries.sort((a, b) => a.localeCompare(b));
    setEntriesText(entries.join("\n"));
    toast.success("Entries sorted");
  };

  const uploadBackgroundImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => setBackgroundImage(e.target?.result as string);
    reader.readAsDataURL(file);
    toast.success("Background uploaded");
  };

  const removeBackgroundImage = () => {
    setBackgroundImage(null);
    toast.success("Background removed");
  };

  return {
    entriesText,
    setEntriesText,
    removeWinner,
    setRemoveWinner,
    backgroundImage,
    shareUrl,
    exportAsText,
    exportAsJson,
    importFromFile,
    copyToClipboard,
    shuffleEntries,
    sortEntries,
    uploadBackgroundImage,
    removeBackgroundImage,
  };
};
