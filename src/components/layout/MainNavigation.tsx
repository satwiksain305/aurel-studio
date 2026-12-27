"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/config/site";

export function MainNavigation() {
  const pathname = usePathname();
  return <DesktopLinks key={pathname} pathname={pathname} />;
}

function DesktopLinks({ pathname }: { pathname: string }) {
  const active = navigation.find(
    ([, url]) => url === pathname || pathname.startsWith(url + "/"),
  )?.[1];
  const [highlighted, setHighlight] = useState(active);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelReturn() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }

  function scheduleReturn() {
    cancelReturn();
    timer.current = setTimeout(() => setHighlight(active), 900);
  }

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [pathname]);

  return (
    <nav
      aria-label="Main"
      onMouseEnter={cancelReturn}
      onMouseLeave={scheduleReturn}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          scheduleReturn();
      }}
    >
      {navigation.map(([label, url]) => (
        <Link
          key={url}
          href={url}
          aria-current={pathname === url ? "page" : undefined}
          data-highlighted={highlighted === url}
          onMouseEnter={() => {
            cancelReturn();
            setHighlight(url);
          }}
          onFocus={() => {
            cancelReturn();
            setHighlight(url);
          }}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
