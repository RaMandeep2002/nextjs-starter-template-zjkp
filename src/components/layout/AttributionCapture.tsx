"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/** Saves the visit's landing page and campaign tags for the contact form. */
export function AttributionCapture() {
  useEffect(() => captureAttribution(), []);
  return null;
}
