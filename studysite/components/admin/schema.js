// What each page editor shows. type: text | area | image | color | font | list (of objects) | strings
const T = (k, label, hint) => ({ k, label, type: 'text', hint });
const A = (k, label, hint) => ({ k, label, type: 'area', hint });
const I = (k, label, hint) => ({ k, label, type: 'image', hint });
export const FONTS = ['Poppins', 'Inter', 'Roboto', 'Open Sans', 'Montserrat', 'Lato', 'Nunito', 'Hind Siliguri', 'Noto Sans Bengali', 'Playfair Display'];

export const PAGES = {
  home: { label: 'Home', icon: '🏠', url: '/', path: 'home', sections: [
    { title: 'Hero (top of page)', fields: [T('eyebrow', 'Small line above title'), T('title1', 'Title – line 1'), T('title2', 'Title – line 2 (coloured)'), T('subtitle', 'Subtitle'),
      { k: 'bullets', label: 'Tick points', type: 'strings' }, T('btn1', 'Main button text'), T('btn2', 'Second button text'), I('heroImage', 'Hero image', 'Leave empty to show the default illustration.')] },
    { title: 'Scrolling announcement bar', fields: [{ k: 'ticker', label: 'Messages', type: 'strings', hint: 'These slide across the blue bar.' }] },
    { title: 'Highlights (icon row)', fields: [{ k: 'features', label: 'Highlights', type: 'list', name: 'title', of: [T('icon', 'Emoji / icon'), T('title', 'Text')] }] },
    { title: 'Universities', fields: [T('uniTitle', 'Section title'), T('uniSub', 'Section subtitle'), { k: 'universities', label: 'Universities', type: 'list', name: 'name', of: [T('name', 'Name'), I('logo', 'Logo')] }] },
    { title: 'Why choose us', fields: [T('whyTitle', 'Title'), { k: 'why', label: 'Reasons', type: 'strings' }, T('whyBtn', 'Button text'), I('whyImage', 'Image (optional)')] },
    { title: 'Visa process steps', fields: [T('stepsTitle', 'Title'), T('stepsSub', 'Subtitle'), { k: 'steps', label: 'Steps', type: 'list', name: 'title', of: [T('icon', 'Emoji / icon'), T('title', 'Step name')] }] },
    { title: 'Numbers band (animated counters)', fields: [{ k: 'stats', label: 'Numbers', type: 'list', name: 'label', of: [T('value', 'Number (e.g. 5000)'), T('suffix', 'After number (e.g. + or %)'), T('label', 'Label')] }] },
    { title: 'Reviews slider', fields: [T('storiesTitle', 'Title'), T('storiesSub', 'Subtitle'), T('writeReview', 'Google "write a review" button text'), { k: 'stories', label: 'Your own reviews / success stories (shown with Google reviews)', type: 'list', name: 'name', of: [T('name', 'Student name'), T('uni', 'University'), A('text', 'Story'), I('image', 'Photo')] }] },
    { title: 'Call-to-action banner', fields: [T('ctaTitle', 'Title'), A('ctaText', 'Text'), T('ctaBtn', 'Button text')] },
  ], extra: [{ title: 'Visa finder (home page box)', path: 'finder', fields: [T('title', 'Box title'), A('sub', 'Box subtitle'), { k: 'citizens', label: 'Citizenship list', type: 'strings' },
      { k: 'countries', label: 'Countries', type: 'list', name: 'name', of: [T('name', 'Country'), T('flag', 'Flag emoji'), { k: 'visas', label: 'Visa types', type: 'list', name: 'type', of: [T('type', 'Visa type'), T('fee', 'Fee'), T('time', 'Processing time'), { k: 'documents', label: 'Documents needed', type: 'strings' }, A('note', 'Extra note')] }] }] }] },
  blog: { label: 'Blog page', icon: '📰', url: '/blog', path: 'blog', sections: [{ title: 'Blog page heading', fields: [T('title', 'Page title'), A('sub', 'Subtitle')] }], note: 'To write or edit articles go to Posts.' },
  visa: { label: 'Visa page', icon: '🛂', url: '/student-visa', path: 'visa', sections: [
    { title: 'Page heading', fields: [T('title', 'Page title'), A('intro', 'Introduction'), I('heroImage', 'Banner image')] },
    { title: 'Content sections', fields: [{ k: 'sections', label: 'Sections', type: 'list', name: 'heading', of: [T('heading', 'Heading'), A('text', 'Text')] }] },
    { title: 'Requirements checklist', fields: [{ k: 'requirements', label: 'Requirements', type: 'strings' }] }] },
  contact: { label: 'Contact page', icon: '✉️', url: '/contact', path: 'contact', sections: [
    { title: 'Page text', fields: [T('title', 'Page title'), A('intro', 'Introduction'), T('successMsg', 'Message shown after sending')] },
    { title: 'Map location', fields: [{ k: 'showMap', label: 'Show map on the Contact page', type: 'check' }, T('mapTitle', 'Map heading'), A('mapAddress', 'Location / address for the map', 'Type the full address or place name, e.g. "Dhanmondi 27, Dhaka". The map updates automatically. Empty = uses the address from Settings.'), A('mapEmbed', 'Or paste a Google Maps embed code (optional)', 'In Google Maps: Share → Embed a map → Copy HTML, then paste it here. This overrides the address above.')] }], note: 'Phone, email and address are in Settings.' },
};



visa: { label: 'Visa page', icon: '🛂', url: '/student-visa', path: 'visa', sections: [
    { title: 'Page heading', fields: [T('title', 'Page title'), A('intro', 'Introduction'), I('heroImage', 'Banner image')] },
    { title: 'Content sections', fields: [{ k: 'sections', label: 'Sections', type: 'list', name: 'heading', of: [T('heading', 'Heading'), A('text', 'Text')] }] },
    { title: 'Requirements checklist', fields: [{ k: 'requirements', label: 'Requirements', type: 'strings' }] },
    { title: 'FAQ', fields: [{ k: 'faqs', label: 'FAQs', type: 'list', name: 'q', of: [T('q', 'Question'), A('a', 'Answer')] }] }] },