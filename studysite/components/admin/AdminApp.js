'use client';
import { useEffect, useState } from 'react';
import { Toaster, MediaLibrary } from './ui';
import { PAGES } from './schema';
import Overview from './Overview'; import PageEditor from './PageEditor'; import { PostList, PostEdit } from './Posts';
import { Apps, Messages } from './Lists'; import { Settings, Account } from './Settings';

export default function AdminApp({ username, mustChange }) {
  const route = () => (mustChange ? '/profile' : location.hash.replace(/^#/, '') || '/');
  const [r, setR] = useState('/'); const [menu, setMenu] = useState(false);
  useEffect(() => { setR(route()); const h = () => { setR(route()); setMenu(false); window.scrollTo(0, 0); }; window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h); }, []);
  const go = (p) => { location.hash = p; };
  const seg = r.split('/').filter(Boolean); const top = seg[0] || 'dashboard';
  const lock = mustChange;
  const Item = ({ to, icon, label, on, badge }) => <button disabled={lock && to !== '/profile'} className={on ? 'on' : ''} onClick={() => go(to)}><span className="ico">{icon}</span>{label}{badge ? <span className="badge">{badge}</span> : null}</button>;
  let view;
  if (top === 'dashboard') view = <Overview username={username} go={go} />;
  else if (top === 'posts') view = seg[1] ? <PostEdit key={seg[1]} id={seg[1]} go={go} /> : <PostList go={go} />;
  else if (top === 'media') view = <div><div className="wp-head"><h1>Media Library</h1></div><MediaLibrary /></div>;
  else if (top === 'pages' && PAGES[seg[1]]) view = <PageEditor key={seg[1]} pageKey={seg[1]} />;
  else if (top === 'applications') view = <Apps />; else if (top === 'messages') view = <Messages />;
  else if (top === 'settings') view = <Settings />; else if (top === 'profile') view = <Account username={username} forced={mustChange} />;
  else view = <Overview username={username} go={go} />;
  return (<div>
    <div className="wp-bar"><button className="wp-burger" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
      <a href="/" target="_blank">🏠 Visit site</a><a href="#/posts/new" style={lock ? { pointerEvents: 'none', opacity: .4 } : {}}>＋ New</a><span className="grow" />
      <a href="#/profile">👤 Howdy, {username}</a><button onClick={async () => { await fetch('/api/logout', { method: 'POST' }); location.href = '/admin/login'; }}>Log Out</button></div>
    <aside className={'wp-side' + (menu ? ' open' : '')}>
      <Item to="/" icon="📊" label="Dashboard" on={top === 'dashboard'} />
      <Item to="/posts" icon="📝" label="Posts" on={top === 'posts'} />
      {top === 'posts' && <div className="sub"><button className={!seg[1] ? 'on' : ''} onClick={() => go('/posts')}>All Posts</button><button className={seg[1] === 'new' ? 'on' : ''} onClick={() => go('/posts/new')}>Add New</button></div>}
      <Item to="/media" icon="🖼" label="Media" on={top === 'media'} />
      <Item to="/pages/home" icon="📄" label="Pages" on={top === 'pages'} />
      {top === 'pages' && <div className="sub">{Object.entries(PAGES).map(([k, p]) => <button key={k} className={seg[1] === k ? 'on' : ''} onClick={() => go('/pages/' + k)}>{p.label}</button>)}</div>}
      <hr /><Item to="/applications" icon="🎓" label="Applications" on={top === 'applications'} /><Item to="/messages" icon="✉️" label="Messages" on={top === 'messages'} />
      <hr /><Item to="/settings" icon="⚙️" label="Settings" on={top === 'settings'} /><Item to="/profile" icon="👤" label="Profile" on={top === 'profile'} /></aside>
    <main className="wp-main"><div className="wp-wrap">{view}</div></main><Toaster /></div>);
}
