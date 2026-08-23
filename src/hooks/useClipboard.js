import { useState, useCallback } from "react";

export function useClipboard(timeout = 2500) {
  const [copied, setCopied] = useState(false);
  const [copiedText, setCopiedText] = useState("");

  const copy = useCallback((text) => {
    if (!navigator?.clipboard) {
      // Fallback for older environments
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setCopiedText(text);
      } catch (err) {
        console.error("Failed to copy text: ", err);
      }
      document.body.removeChild(textArea);
    } else {
      navigator.clipboard.writeText(text).then(
        () => {
          setCopied(true);
          setCopiedText(text);
        },
        (err) => {
          console.error("Async: Could not copy text: ", err);
        }
      );
    }

    setTimeout(() => {
      setCopied(false);
    }, timeout);
  }, [timeout]);

  return { copied, copiedText, copy };
}
