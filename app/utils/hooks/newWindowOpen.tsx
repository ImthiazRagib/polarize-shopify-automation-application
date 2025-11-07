import { useEffect, useState } from "react";

type WindowOptions = {
  url: string;
  width?: number;
  height?: number;
  left?: number;
  top?: number;
};

export const useNewWindow = () => {
  const [isWindowOpen, setIsWindowOpen] = useState(false);
  const [windowId, setWindowId] = useState<number | null>(null);
  const [globalLoading, setGlobalLoading] = useState(false);

  const openNewWindow = (options: WindowOptions) => {
    chrome.windows.create(
      {
        url: options.url,
        type: "popup",
        width: options.width || 500,
        height: options.height || 500,
        focused: true,
        left:
          options.left ||
          Math.floor((screen.width - (options.width || 500)) / 2),
        top:
          options.top ||
          Math.floor((screen.height - (options.height || 500)) / 2),
      },
      (newWindow) => {
        if (newWindow && newWindow.id) {
          setGlobalLoading(true);
          setIsWindowOpen(true);
          setWindowId(newWindow.id); // Store the window ID for later use
          chrome.windows.update(newWindow.id, {
            width: options.width || 500,
            height: options.height || 500,
            focused: true,
            state: "normal",
            left:
              options.left ||
              Math.floor((screen.width - (options.width || 500)) / 2),
            top:
              options.top ||
              Math.floor((screen.height - (options.height || 500)) / 2),
          });
        }
      },
    );
  };

  useEffect(() => {
    const handleWindowClose = (closedWindowId: number) => {
      if (closedWindowId === windowId) {
        setGlobalLoading(false);
        setIsWindowOpen(false);
        setWindowId(null);
      }
    };

    chrome.windows.onRemoved.addListener(handleWindowClose);

    // Cleanup listener on unmount
    return () => {
      chrome.windows.onRemoved.removeListener(handleWindowClose);
    };
  }, [windowId]);

  return { isWindowOpen, openNewWindow };
};
