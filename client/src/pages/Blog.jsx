import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import { getAllPosts } from '../content';

const POSTS_PER_PAGE = 10;

const TOPICS = [
  { id: 'all', label: 'All writing', tags: null },
  { id: 'ai', label: 'AI & workflows', tags: ['ai', 'workflow', 'productivity'] },
  {
    id: 'engineering',
    label: 'Engineering',
    tags: [
      'platform-engineering',
      'architecture',
      'iam',
      'backend',
      'security',
      'observability',
      'incident-response',
      'react',
      'state-management',
      'frontend',
      'javascript',
      'engineering',
    ],
  },
  { id: 'product', label: 'Product & UX', tags: ['accessibility', 'ux', 'product'] },
  { id: 'personal', label: 'Personal', tags: ['personal', 'football', 'life', 'berlin', 'intro', 'meta', 'career'] },
];

const dateFormatter = new Intl.DateTimeFormat('en', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

function formatDate(dateString) {
  return dateFormatter.format(new Date(`${dateString}T00:00:00Z`));
}

function matchesTopic(post, topic) {
  if (!topic.tags) return true;
  return post.tags.some((tag) => topic.tags.includes(tag.toLowerCase()));
}

function CoverImage({ src, priority = false }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <div className="relative aspect-[3/2] overflow-hidden rounded-t-2xl bg-muted">
      {!loaded && <div className="absolute inset-0 bg-muted" aria-hidden="true" />}
      <img
        src={src}
        alt=""
        role="presentation"
        className={`h-full w-full object-cover transition-opacity duration-200 motion-reduce:transition-none ${loaded ? 'opacity-100' : 'opacity-0'}`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function PostCard({ post, baseUrl, priority = false, rowSpan = 1 }) {
  return (
    <article className="min-w-0 self-start" style={{ gridRowEnd: `span ${rowSpan}` }}>
      <Link
        to={`/blog/${post.slug}`}
        className="group/card block cursor-pointer rounded-2xl border border-border/80 bg-card shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {post.cover && <CoverImage src={`${baseUrl}${post.cover}`} priority={priority} />}

        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
              {post.tags[0] || 'field note'}
            </span>
            <time dateTime={post.date} className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">
              {formatDate(post.date)}
            </time>
          </div>

          <h2 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground text-pretty transition-colors group-hover/card:text-primary sm:text-xl">
            {post.title}
          </h2>

          <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {post.excerpt}
          </p>

          {post.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Topics">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border/70 bg-background/70 px-2 py-1 font-mono text-[10px] leading-none text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
              {post.tags.length > 3 && (
                <span className="self-center font-mono text-[10px] text-muted-foreground/70">
                  +{post.tags.length - 3}
                </span>
              )}
            </div>
          )}

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/70 pt-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock3 size={13} aria-hidden="true" />
              {post.readTime} min read
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-medium text-primary">
              Read <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

function MasonryGrid({ posts, baseUrl }) {
  const gridRef = useRef(null);
  const [rowSpans, setRowSpans] = useState([]);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    const measure = () => {
      const styles = getComputedStyle(grid);
      const rowHeight = Number.parseFloat(styles.gridAutoRows) || 8;
      const rowGap = Number.parseFloat(styles.rowGap) || 0;
      const nextSpans = Array.from(grid.children, (item) =>
        Math.ceil((item.getBoundingClientRect().height + rowGap) / (rowHeight + rowGap)),
      );

      setRowSpans((current) =>
        current.length === nextSpans.length && current.every((span, index) => span === nextSpans[index])
          ? current
          : nextSpans,
      );
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;

    const observer = new ResizeObserver(measure);
    Array.from(grid.children).forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [posts]);

  return (
    <div ref={gridRef} className="grid auto-rows-[8px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <PostCard key={post.slug} post={post} baseUrl={baseUrl} priority={index === 0} rowSpan={rowSpans[index] || 1} />
      ))}
    </div>
  );
}

export default function BlogPage() {
  const allPosts = useMemo(() => getAllPosts(), []);
  const [activeTopic, setActiveTopic] = useState('all');
  const [visible, setVisible] = useState(POSTS_PER_PAGE);

  const currentTopic = TOPICS.find((topic) => topic.id === activeTopic) || TOPICS[0];
  const filteredPosts = allPosts.filter((post) => matchesTopic(post, currentTopic));
  const visiblePosts = filteredPosts.slice(0, visible);
  const hasMore = visible < filteredPosts.length;

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14" aria-labelledby="writing-title">
      <header className="relative border-b border-border/80 pb-8 sm:pb-10">
        <div className="flex items-center gap-2">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Field notes <span className="text-border">/</span> Phat Pham
          </p>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-10">
          <div>
            <h1 id="writing-title" className="max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-foreground text-balance sm:text-6xl">
              Engineering is more than code.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Notes on useful products, reliable systems, AI-native work, and the human decisions behind them.
            </p>
          </div>

          <div className="hidden border-l border-border pl-4 pb-1 md:block">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Archive order</p>
            <p className="mt-1 text-sm font-medium text-foreground">Latest first</p>
          </div>
        </div>
      </header>

      <section className="pt-6" aria-label="Filter writing by topic">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Topics">
          {TOPICS.map((topic) => {
            const count = allPosts.filter((post) => matchesTopic(post, topic)).length;
            const selected = topic.id === activeTopic;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  setActiveTopic(topic.id);
                  setVisible(POSTS_PER_PAGE);
                }}
                aria-pressed={selected}
                className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border px-2 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:gap-2 sm:px-3 sm:text-xs ${
                  selected
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border/80 bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <span>{topic.label}</span>
                <span className="font-mono text-[10px] tabular-nums opacity-65">{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="archive-title">
        <div className="mb-4 flex items-end justify-between gap-4 border-b border-border/70 pb-3">
          <h2 id="archive-title" className="text-sm font-semibold tracking-tight text-foreground">
            {currentTopic.id === 'all' ? 'The archive' : currentTopic.label}
          </h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {String(filteredPosts.length).padStart(2, '0')} {filteredPosts.length === 1 ? 'note' : 'notes'}
          </p>
        </div>

        {visiblePosts.length > 0 ? (
          <MasonryGrid posts={visiblePosts} baseUrl={import.meta.env.BASE_URL} />
        ) : (
          <div className="rounded-2xl border border-border/80 bg-card px-6 py-12 text-center">
            <p className="font-medium text-foreground">No notes in this collection yet.</p>
            <p className="mt-2 text-sm text-muted-foreground">Choose another topic to keep browsing.</p>
          </div>
        )}
      </section>

      {hasMore && (
        <div className="pt-6 text-center">
          <button
            type="button"
            onClick={() => setVisible((count) => count + POSTS_PER_PAGE)}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label={`Load more posts. Showing ${visiblePosts.length} of ${filteredPosts.length}`}
          >
            Load more <span className="font-mono text-xs text-muted-foreground">{visiblePosts.length}/{filteredPosts.length}</span>
          </button>
        </div>
      )}
    </main>
  );
}
