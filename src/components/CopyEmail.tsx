"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Icon } from "./Icon";

export function CopyEmail() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timeout = setTimeout(() => setStatus(""), 2400);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.links.email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy");
    }
  }

  return (
    <button type="button" className="copy-email glass" onClick={copy} aria-label="Copy email address">
      <Icon name={status === "Copied" ? "check" : "copy"} size={18} />
      <span role="status">{status}</span>
    </button>
  );
}
