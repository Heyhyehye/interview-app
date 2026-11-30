import type { Media } from '../data/questions'

/** 질문에 필요한 사진/영상. src 가 비어 있으면 자리 표시 상자를 보여 줍니다. */
export function MediaBlock({ media }: { media: Media }) {
  if (media.type === 'images') {
    return (
      <figure className="media">
        <div className={`media-grid cols-${Math.min(media.items.length, 2)}`}>
          {media.items.map((img) => (
            <div key={img.label} className="media-item">
              <div className="media-label">{img.label}</div>
              {img.src ? (
                <img src={img.src} alt={img.alt ?? img.label} loading="lazy" />
              ) : (
                <div className="placeholder">이미지 준비 중</div>
              )}
            </div>
          ))}
        </div>
        {media.caption && <figcaption>{media.caption}</figcaption>}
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
