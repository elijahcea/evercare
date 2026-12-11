"use client";

import type { ImageLoaderProps } from "next/image";

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
/** Folder the images were uploaded to by scripts/upload-images.mjs. */
const FOLDER = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER ?? "evercare";

/**
 * Turns a local path like `/images/hero.jpg` into a Cloudinary delivery URL
 * that resizes to `width` and picks the best format (AVIF/WebP) per browser.
 *
 * Without NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, images are served from /public
 * unoptimized, so local development works without a Cloudinary account.
 */
export default function cloudinaryLoader({
  src,
  width,
  quality,
}: ImageLoaderProps) {
  if (/^https?:\/\//.test(src)) return src;
  if (!CLOUD_NAME) return `${src}?w=${width}`;

  const transforms = [
    "f_auto",
    "c_limit",
    `w_${width}`,
    quality ? `q_${quality}` : "q_auto",
  ].join(",");

  const img = src.split("/").pop();

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms}/${FOLDER}/${img}`;
}
