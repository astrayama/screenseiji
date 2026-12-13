import { ArrowUpRight } from 'lucide-react'
import Fit from '@/components/home/Fit'
import VideoPlayer from '@/components/home/VideoPlayer'
import { BUTTON_OUTLINE, CONTAINER, H2, LEAD, TEXT_LINK } from '@/components/ui'
import { reviewsSite, socialLinks, youtube } from '@/lib/data'
import { watch } from '@/lib/home-content'
import { cn } from '@/lib/utils'
import { getLatestVideo, UPLOADS_PLAYLIST_ID } from '@/lib/youtube'

const [spotify, applePodcasts] = socialLinks.listen
const tiktok = socialLinks.content.find(link => link.label === 'TikTok')!

const PODCAST_LINKS = [
  { label: 'Spotify', href: spotify.href },
  { label: 'Apple Podcasts', href: applePodcasts.href },
  { label: 'YouTube', href: youtube.podcastPlaylistUrl },
]

const ROW = 'py-4 first:pt-0 last:pb-0'
const ROW_NAME = 'font-display text-[1.375rem] font-medium leading-tight text-plum-900'
const ROW_DETAIL = 'text-sm leading-6 text-plum-700'
const ROW_LINK = cn(TEXT_LINK, 'mt-1 inline-flex min-h-11 items-center gap-1 text-[0.9375rem] sm:min-h-0')

function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

export default async function Watch() {
  const video = await getLatestVideo()

  return (
    <section id="watch" aria-labelledby="watch-title" className="py-8 sm:py-[4.5rem]">
      <div className={CONTAINER}>
        <h2 id="watch-title" className={H2}>{watch.title}</h2>
        <p className={cn(LEAD, 'mt-3 max-w-[60ch]')}>
          <Fit short={watch.short} long={watch.lead} />
        </p>

        <div
          className={cn(
            'mt-8 grid gap-8',
            video?.short
              ? 'lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-20'
              : 'lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10',
          )}
        >
          <div>
            {video ? (
              <>
                {/* A Short plays in its own upright frame */}
                <div className={cn(video.short && 'max-w-[16rem] sm:max-w-[18rem]')}>
                  <VideoPlayer id={video.id} title={video.title} thumbnail={video.thumbnail} vertical={video.short} />
                </div>
                {video.title && (
                  <h3 className="mt-5 text-balance font-display text-[1.625rem] font-medium leading-tight text-plum-900 sm:text-[1.75rem]">
                    {video.title}
                  </h3>
                )}
                <p className="mt-1.5 text-sm text-plum-700">
                  {video.short ? 'Latest Short' : 'Latest video'} · <Fit short={watch.metaShort} long={watch.meta} />
                </p>
              </>
            ) : UPLOADS_PLAYLIST_ID ? (
              // No single video could be found: play the channel's uploads, newest first.
              <>
                <VideoPlayer playlistId={UPLOADS_PLAYLIST_ID} title={watch.playlist.title} />
                <h3 className="mt-5 font-display text-[1.625rem] font-medium leading-tight text-plum-900 sm:text-[1.75rem]">
                  {watch.playlist.title}
                </h3>
                <p className="mt-1.5 text-sm text-plum-700">
                  {watch.playlist.label} · <Fit short={watch.metaShort} long={watch.meta} />
                </p>
              </>
            ) : (
              <a
                href={youtube.channelUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="flex aspect-video items-center justify-center gap-2 rounded-[1.5rem] bg-gradient-to-br from-blush via-glow to-mist font-display text-2xl text-plum-900 shadow-card"
              >
                Watch on YouTube
                <ArrowUpRight size={22} aria-hidden />
                <NewTab />
              </a>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={youtube.subscribeUrl} target="_blank" rel="noopener noreferrer" className={cn(BUTTON_OUTLINE, 'w-full sm:w-auto')}>
                {watch.subscribe}
                <NewTab />
              </a>
              <a href={youtube.channelUrl} target="_blank" rel="me noopener noreferrer" className={cn(ROW_LINK, 'hidden sm:inline-flex')}>
                {watch.allVideos}
                <ArrowUpRight size={15} aria-hidden />
                <NewTab />
              </a>
            </div>
          </div>

          {/* Everything else the channel makes, as one quiet list */}
          <div>
            <h3 className="text-[0.9375rem] font-bold text-plum-900">{watch.more.title}</h3>
            <ul className="mt-4 divide-y divide-mist border-y border-mist py-4">
              <li className={ROW}>
                <div>
                  <p className={ROW_NAME}>{watch.more.reviews.name}</p>
                  <p className={ROW_DETAIL}>{watch.more.reviews.detail}</p>
                </div>
                <a href={reviewsSite.url} target="_blank" rel="noopener noreferrer" className={ROW_LINK}>
                  {watch.more.reviews.cta}
                  <ArrowUpRight size={15} aria-hidden />
                  <span className="sr-only"> at {reviewsSite.host} (opens in a new tab)</span>
                </a>
              </li>
              <li className={ROW}>
                <div>
                  <p className={ROW_NAME}>{watch.more.podcast.name}</p>
                  <p className={ROW_DETAIL}>{watch.more.podcast.detail}</p>
                  <ul aria-label={`Listen to ${watch.more.podcast.name}`} className="mt-1 flex flex-wrap gap-x-4">
                    {PODCAST_LINKS.map(link => (
                      <li key={link.label}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className={ROW_LINK}>
                          {link.label}
                          <NewTab />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
              <li className={ROW}>
                <div>
                  <p className={ROW_NAME}>{watch.more.tiktok.name}</p>
                  <p className={ROW_DETAIL}>{watch.more.tiktok.detail}</p>
                </div>
                <a href={tiktok.href} target="_blank" rel="me noopener noreferrer" className={ROW_LINK}>
                  TikTok {tiktok.handle}
                  <ArrowUpRight size={15} aria-hidden />
                  <NewTab />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
