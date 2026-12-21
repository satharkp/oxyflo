import { useEffect, useState } from 'react';
import { useClient, useCurrentUser, useWorkspace } from 'sanity';
import { IntentLink, Link } from 'sanity/router';
import { ArrowUpRight, ChevronRight, EyeOff, ImagePlus, Palette, Plus, RefreshCw } from 'lucide-react';
import { collections } from './collections';

const types = collections.map(({ type }) => type);
const overviewQuery = `{
  "counts": {${types.map(type => `"${type}": count(*[_type == "${type}"])`).join(',')}},
  "recent": *[_type in $types] | order(_updatedAt desc)[0...5] {
    _id, _type, _updatedAt, isVisible,
    "title": coalesce(name, title, question, customerName),
    "photo": coalesce(image.asset->url, photo.asset->url, videoThumbnail.asset->url)
  }
}`;
const dateFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Overview() {
  const client = useClient({ apiVersion: '2026-12-11' });
  const user = useCurrentUser();
  const { basePath } = useWorkspace();
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setFailed(false);
    client.fetch(overviewQuery, { types }, { perspective: 'published', signal })
      .then(result => { if (!signal.aborted) setData(result); })
      .catch(() => { if (!signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [client, refresh]);

  const firstName = user?.name?.trim().split(/\s+/)[0];
  return (
    <div className="of-overview">
      <div className="of-container">
        <section className="of-hero">
          <div className="of-kicker"><span /> Website overview</div>
          <h1>Welcome back{firstName && !firstName.includes('@') ? ', ' + firstName : ''}</h1>
          <p>What would you like to update today?</p>
          <div className="of-shortcuts">
            <IntentLink intent="create" params={{ type: 'product' }}><Plus size={18} aria-hidden /> Add product</IntentLink>
            <IntentLink intent="create" params={{ type: 'project' }}><ImagePlus size={17} aria-hidden /> Add project</IntentLink>
          </div>
        </section>
        <Link className="of-design" href={basePath + '/structure/websiteSettings'}>
          <span className="of-tile"><Palette size={22} aria-hidden /></span>
          <span className="of-label">
            <strong>Website Design &amp; Settings</strong>
            <small>Colours, fonts, banners, sections, page SEO and legal pages</small>
          </span>
          <span className="of-design-hint">Edit &amp; preview</span>
          <ChevronRight size={18} aria-hidden />
        </Link>
        <div className="of-panels">
          <section className="of-panel">
            <div className="of-panel-heading">
              <h2>Website content</h2><span>Published</span>
            </div>
            {collections.map(({ type, title, detail, icon: Icon }) => (
              <Link key={type} className="of-row" href={basePath + '/structure/' + type}>
                <span className={'of-tile of-' + type}><Icon size={21} aria-hidden /></span>
                <span className="of-label"><strong>{title}</strong><small>{detail}</small></span>
                <span className="of-count">{data?.counts[type] ?? '—'}</span>
                <ChevronRight size={16} aria-hidden />
              </Link>
            ))}
          </section>
          <section className="of-panel">
            <div className="of-panel-heading">
              <h2>Recently published</h2>
              <button type="button" title="Refresh overview" aria-label="Refresh overview" onClick={() => setRefresh(n => n + 1)}>
                <RefreshCw size={16} aria-hidden />
              </button>
            </div>
            {failed ? (
              <p className="of-message" role="alert">Couldn’t load the latest content. <button type="button" onClick={() => setRefresh(n => n + 1)}>Try again</button></p>
            ) : !data ? (
              <p className="of-message" role="status">Loading content…</p>
            ) : data.recent.length === 0 ? (
              <p className="of-message">Your first published item will appear here.</p>
            ) : data.recent.map(item => {
              const { title, icon: Icon } = collections.find(({ type }) => type === item._type);
              return (
                <IntentLink key={item._id} className="of-row" intent="edit" params={{ type: item._type, id: item._id }}>
                  {item.photo ? (
                    <img className="of-thumb" src={item.photo + '?w=112&h=88&fit=crop&auto=format'} alt="" />
                  ) : (
                    <span className={'of-tile of-' + item._type}><Icon size={20} aria-hidden /></span>
                  )}
                  <span className="of-label">
                    <strong>{item.title || title}</strong>
                    <small>{title} · <time dateTime={item._updatedAt}>{dateFormat.format(new Date(item._updatedAt))}</time></small>
                  </span>
                  {item.isVisible === false && <span className="of-hidden"><EyeOff size={14} aria-hidden /> Hidden</span>}
                  <ArrowUpRight size={16} aria-hidden />
                </IntentLink>
              );
            })}
          </section>
        </div>
      </div>
    </div>
  );
}
