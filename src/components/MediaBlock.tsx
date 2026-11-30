import { useEffect, useState } from 'react'
import type { Media, MediaImage } from '../data/questions'

/** 질문에 필요한 사진/영상. src 가 비어 있으면 자리 표시 상자를 보여 줍니다. */
export function MediaBlock({ media }: { media: Media }) {
  const [zoomed, setZoomed] = useState<MediaImage | null>(null)

  useEffect(() => {
    if (!zoomed) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoomed(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed])

  if (media.type === 'images') {
    return (
      <figure className="media">
        <div className={`media-grid cols-${Math.min(media.items.length, 2)}`}>
          {media.items.map((img) => (
            <div key={img.label} className="media-item">
              <div className="media-label">{img.label}</div>
              {img.src ? (
                <button className="media-zoom" onClick={() => setZoomed(img)} aria-label={`${img.label} 크게 보기`}>
                  <span className="phone">
                    <img src={img.src} alt={img.alt ?? img.label} loading="lazy" />
                  </span>
                </button>
              ) : (
                <div className="placeholder">이미지 준비 중</div>
              )}
            </div>
          ))}
        </div>
        {media.caption && <figcaption>{media.caption}</figcaption>}

        {zoomed && (
          <div className="lightbox" role="dialog" aria-modal="true" aria-label={zoomed.label} onClick={() => setZoomed(null)}>
            <div className="lightbox-bar">
              <span>{zoomed.label}</span>
              <button className="lightbox-close" onClick={() => setZoomed(null)}>
                닫기
              </button>
            </div>
            <div className="lightbox-body">
              <span className="phone large" onClick={(e) => e.stopPropagation()}>
                <img src={zoomed.src} alt={zoomed.alt ?? zoomed.label} />
              </span>
            </div>
          </div>
        )}
      </figure>
    )
  }

  return (
    <figure className="media">
      {media.src ? (
        <video className="video" src={media.src} poster={media.poster} controls playsInline preload="metadata" />
      ) : (
        <div className="placeholder video-placeholder">영상 준비 중</div>
      )}
      {media.caption && <figcaption>{media.caption}</figcaption>}
    </figure>
  )
}
