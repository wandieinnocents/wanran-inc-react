import { useState } from 'react'
import { ImageOff } from 'lucide-react'

/**
 * Image with lazy loading, a fixed aspect-ratio box (prevents layout shift)
 * and a graceful fallback if the file fails to load.
 */
export default function SmartImage({ src, alt, className = '', imgClassName = '', priority = false, ratio = 'aspect-4/3' }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-slate-100 ${ratio} ${className}`}>
      {failed || !src ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-linear-to-br from-slate-100 to-slate-200 text-slate-400">
          <ImageOff className="size-7" aria-hidden="true" />
          <span className="text-xs font-medium">Image unavailable</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}
