import { useState } from "react";

const PLACEHOLDER =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<rect width="64" height="64" fill="#e6e6e6"/>' +
      '<circle cx="32" cy="24" r="12" fill="#b3b3b3"/>' +
      '<path d="M8 64c0-13.3 10.7-24 24-24s24 10.7 24 24z" fill="#b3b3b3"/>' +
      "</svg>"
  );

interface AvatarProps {
  image: string;
  username: string;
  className?: string;
}

export default function Avatar({ image, username, className }: AvatarProps) {
  const [failed, setFailed] = useState(false);

  const src = !image || failed ? PLACEHOLDER : image;

  return <img src={src} alt={`${username}'s avatar`} className={className} onError={() => setFailed(true)} />;
}
