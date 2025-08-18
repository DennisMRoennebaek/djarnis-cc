'use client';
import { useEffect, useState } from 'react';
import { ref, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import Image from 'next/image';

const videoObjects = [
  'videos/194808_OG_00001.mp4',
  'videos/194403_OG_00001.mp4',
  'videos/193625_OG_00001.mp4',
  'videos/192004_OG_00001.mp4',
];

export default function Avatar() {
  const [hovered, setHovered] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Pick one at mount; you could also switch per hover if you prefer
    const fetchVideo = async () => {
      try {
        const objectPath = videoObjects[Math.floor(Math.random() * videoObjects.length)];
        // If your files live under a folder, include it, e.g. `videos/${objectPath}`
        const videoRef = ref(storage, objectPath);
        const url = await getDownloadURL(videoRef);
        setVideoUrl(url);
      } catch (e) {
        console.error(e);
        setError('Could not load video.');
      }
    };
    fetchVideo();
  }, []);

  return (
    <div
      className="h-[180px] w-[180px] rounded-full overflow-hidden cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Avatar"
    >
      {hovered && videoUrl && !error ? (
        <video
          src={videoUrl}
          className="h-full w-full object-cover rounded-full"
          autoPlay
          loop
          muted
          playsInline
        />
      ) : (
        <Image
          src="/avatar.png"
          alt="Avatar"
          width={180}
          height={180}
          className="h-full w-full object-cover"
          priority
        />
      )}
    </div>
  );
}
