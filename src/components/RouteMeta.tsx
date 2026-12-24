import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMeta } from '../lib/routeMeta';

/** Creates or updates a tag in <head>, or removes it when `value` is null. */
function setHeadTag(tag: 'meta' | 'link', key: string, name: string, valueAttr: string, value: string | null) {
  let el = document.head.querySelector(`${tag}[${key}="${name}"]`);
  if (value === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(valueAttr, value);
}

/** Keeps the title, canonical URL and robots tag in step with the current route. */
export function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, canonical } = getRouteMeta(pathname);
    document.title = title;
    setHeadTag('link', 'rel', 'canonical', 'href', canonical);
    setHeadTag('meta', 'property', 'og:url', 'content', canonical);
    setHeadTag('meta', 'property', 'og:title', 'content', title);
    setHeadTag('meta', 'name', 'twitter:title', 'content', title);
    setHeadTag('meta', 'name', 'robots', 'content', canonical ? null : 'noindex');
  }, [pathname]);

  return null;
}
