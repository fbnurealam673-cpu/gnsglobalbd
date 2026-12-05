import sanitizeHtml from 'sanitize-html';
export const clean = (h) => sanitizeHtml(String(h || ''), { allowedTags: ['h2', 'h3', 'p', 'br', 'b', 'strong', 'i', 'em', 'u', 'ul', 'ol', 'li', 'a', 'img', 'blockquote'], allowedAttributes: { a: ['href'], img: ['src', 'alt'] }, allowedSchemes: ['http', 'https', 'mailto'] });
export const slugify = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'post-' + Date.now();
export const fields = (b) => [String(b.title || '').slice(0, 255), String(b.excerpt || '').slice(0, 500), String(b.image || '').slice(0, 250), clean(b.body), b.status === 'published' ? 'published' : 'draft', String(b.category || 'Visa Related').slice(0, 80)];
