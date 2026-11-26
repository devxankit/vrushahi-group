import { FEATURE_ICONS, SOCIAL_PLATFORMS } from '@/lib/content'

/**
 * Admin form definitions for every editable section of the public website.
 * Each entry maps one SiteSetting key to a tab in Admin → Site Content.
 */

const COUNT_HELP = 'Use {count} to insert the live number of divisions.'

const text = (name, label, extra = {}) => ({ name, label, type: 'text', ...extra })
const area = (name, label, extra = {}) => ({ name, label, type: 'textarea', ...extra })
const image = (name, label, extra = {}) => ({ name, label, type: 'image', ...extra })
const link = (name, label) => ({
  name,
  label,
  type: 'group',
  fields: [text('label', 'Button text', { help: 'Leave empty to hide the button.' }), text('to', 'Link (e.g. /contact)')],
})

const STATUS_FIELD = {
  name: 'contentStatus',
  label: 'Content status',
  type: 'select',
  options: [
    { value: 'complete', label: 'Complete' },
    { value: 'placeholder', label: 'Placeholder (shows “Content pending”)' },
  ],
}

const pageHeroFields = [
  text('eyebrow', 'Small heading above title'),
  text('title', 'Page title'),
  area('description', 'Intro text under title'),
  image('image', 'Banner image'),
  text('imageAlt', 'Banner image description (alt text)', { wide: true }),
]

const seoFields = [
  text('seoTitle', 'Browser tab / SEO title'),
  area('seoDescription', 'SEO description', { rows: 2 }),
]

const aboutPageBase = [
  text('title', 'Page title'),
  text('navLabel', 'Menu label'),
  text('eyebrow', 'Small heading above title'),
  STATUS_FIELD,
  area('summary', 'Summary (intro text + SEO description)'),
  image('image', 'Banner image'),
  text('imageAlt', 'Banner image description (alt text)', { wide: true }),
]

export const contentSections = [
  {
    key: 'siteConfig',
    label: 'General & Contact',
    preview: '/contact',
    description: 'Company name, logo, contact details, map, social links and footer copyright. Shown on every page.',
    fields: [
      {
        name: 'identity',
        type: 'group',
        label: 'Company identity',
        // virtual group: fields below live at the top level of siteConfig
        flatten: true,
        fields: [
          text('name', 'Company name'),
          text('tagline', 'Tagline (top bar)'),
          area('description', 'Short description (footer, default SEO description)'),
          text('url', 'Website URL (used for SEO links)', { placeholder: 'https://www.vrushahi.com' }),
        ],
      },
      {
        name: 'logo',
        type: 'group',
        label: 'Logo & favicon',
        fields: [
          image('mark', 'Logo mark (header & footer icon)'),
          image('full', 'Full logo'),
          image('favicon', 'Favicon (browser tab icon)'),
          text('textPrimary', 'Logo text — line 1'),
          text('textSecondary', 'Logo text — line 2'),
        ],
      },
      {
        name: 'contact',
        type: 'group',
        label: 'Contact details',
        fields: [
          text('phone', 'Phone'),
          text('email', 'Email'),
          {
            name: 'address',
            type: 'group',
            label: 'Address',
            fields: [
              { name: 'lines', label: 'Street address (one line per row)', type: 'lines', rows: 3 },
              text('city', 'City'),
              text('postalCode', 'PIN / postal code'),
              text('state', 'State'),
              text('country', 'Country'),
            ],
          },
        ],
      },
      {
        name: 'map',
        type: 'group',
        label: 'Map location (Contact page)',
        help: 'Find coordinates by right-clicking the location in Google Maps.',
        fields: [
          { name: 'latitude', label: 'Latitude', type: 'number' },
          { name: 'longitude', label: 'Longitude', type: 'number' },
          { name: 'zoom', label: 'Zoom (1–20)', type: 'number' },
          text('label', 'Location label'),
        ],
      },
      {
        name: 'socials',
        type: 'list',
        label: 'Social media links',
        addLabel: 'Add social link',
        newItem: { platform: 'facebook', href: '' },
        itemLabel: (item) => SOCIAL_PLATFORMS[item.platform]?.label || 'Social link',
        fields: [
          {
            name: 'platform',
            label: 'Platform',
            type: 'select',
            options: Object.entries(SOCIAL_PLATFORMS).map(([value, meta]) => ({ value, label: meta.label })),
          },
          text('href', 'Profile URL'),
        ],
      },
      {
        name: 'copyright',
        type: 'group',
        label: 'Footer copyright',
        fields: [
          { name: 'startYear', label: 'Start year', type: 'number' },
          text('holder', 'Copyright holder'),
          text('developerName', 'Developer credit (leave empty to hide)'),
          text('developerUrl', 'Developer link'),
        ],
      },
    ],
  },

  {
    key: 'navigation',
    label: 'Navigation & Menus',
    preview: '/',
    description: 'Menu labels and how divisions are grouped in the Group mega-menu, the Group page and the footer.',
    fields: [
      {
        name: 'labels',
        type: 'group',
        label: 'Menu labels',
        fields: [
          text('home', 'Home'),
          text('about', 'About'),
          text('group', 'Group'),
          text('career', 'Career'),
          text('contact', 'Contact'),
          text('overview', '“Overview” link'),
          text('allDivisions', '“All divisions” link (footer)'),
          text('connect', 'Footer “Connect” column title'),
        ],
      },
      text('headerCtaLabel', 'Header button text'),
      text('aboutMenuHeading', 'About dropdown heading'),
      {
        name: 'groupMenu',
        type: 'group',
        label: 'Group mega-menu',
        help: 'Each column lists cluster names. A division appears under the cluster set on it in Divisions Manager. Divisions in clusters not listed here appear in a “More” column automatically.',
        fields: [
          {
            name: 'columns',
            type: 'list',
            label: 'Columns',
            addLabel: 'Add column',
            newItem: { title: '', clusters: [] },
            itemLabel: (item, i) => item.title || `Column ${i + 1}`,
            fields: [
              text('title', 'Column title'),
              {
                name: 'clusters',
                label: 'Clusters in this column (one per line, in order)',
                type: 'lines',
                rows: 3,
              },
            ],
          },
          text('promoTitle', 'Promo card text (after the division count)'),
          text('promoButtonLabel', 'Promo card button'),
          area('promoText', 'Promo card description', { rows: 2 }),
        ],
      },
    ],
  },

  {
    key: 'homePage',
    label: 'Home Page',
    preview: '/',
    description: 'Hero banner, featured division cards, “Our Experience” block and the division grid heading.',
    fields: [
      {
        name: 'seo',
        type: 'group',
        label: 'SEO',
        fields: [text('title', 'Browser tab / SEO title'), area('description', 'SEO description', { rows: 2 })],
      },
      {
        name: 'hero',
        type: 'group',
        label: 'Hero banner',
        fields: [
          text('eyebrow', 'Small badge text'),
          { name: 'headlineLines', label: 'Headline (one line per row — last row is highlighted)', type: 'lines', rows: 3 },
          area('description', 'Text under headline'),
          image('image', 'Background image'),
          text('imageAlt', 'Image description (alt text)', { wide: true }),
          { ...link('primaryCta', 'Main button'), help: COUNT_HELP },
          link('secondaryCta', 'Second button'),
        ],
      },
      {
        name: 'featured',
        type: 'group',
        label: 'Featured division cards (under the hero)',
        fields: [
          text('linkLabel', 'Card link text'),
          {
            name: 'items',
            type: 'list',
            label: 'Featured divisions',
            addLabel: 'Add featured division',
            newItem: { slug: '', icon: 'building' },
            itemLabel: (item, i) => item.slug || `Card ${i + 1}`,
            fields: [
              {
                name: 'slug',
                label: 'Division',
                type: 'select',
                options: (ctx) => [
                  { value: '', label: '— choose a division —' },
                  ...(ctx.units || []).map((u) => ({ value: u.slug, label: u.shortLabel || u.name })),
                ],
              },
              {
                name: 'icon',
                label: 'Icon',
                type: 'select',
                options: FEATURE_ICONS.map((icon) => ({ value: icon, label: icon })),
              },
            ],
          },
        ],
      },
      {
        name: 'experience',
        type: 'group',
        label: '“Our Experience” block',
        fields: [
          text('eyebrow', 'Small heading'),
          text('title', 'Title'),
          area('body', 'Text', { rows: 5 }),
          image('image', 'Image'),
          text('imageAlt', 'Image description (alt text)', { wide: true }),
          text('buttonLabel', 'Button text (empty hides it)'),
          text('buttonLink', 'Button link'),
        ],
      },
      {
        name: 'groupSection',
        type: 'group',
        label: 'Division grid heading',
        help: COUNT_HELP,
        fields: [text('eyebrow', 'Small heading'), text('title', 'Title'), area('description', 'Description')],
      },
    ],
  },

  {
    key: 'ctaBand',
    label: 'Call-to-Action Band',
    preview: '/',
    description: 'The dark “Get in touch” band shown at the bottom of most pages.',
    fields: [
      text('eyebrow', 'Small heading'),
      text('title', 'Title'),
      area('description', 'Description'),
      link('primary', 'Main button'),
      link('secondary', 'Second button'),
    ],
  },

  {
    key: 'aboutContent',
    label: 'About Pages',
    preview: '/about',
    description: 'The About overview page and its five sub-pages.',
    fields: [
      {
        name: 'overview',
        type: 'group',
        label: 'About overview page (/about)',
        fields: [...seoFields, ...pageHeroFields, text('readMoreLabel', 'Card link text')],
      },
      {
        name: 'companyProfile',
        type: 'group',
        label: 'Company Profile',
        fields: [
          ...aboutPageBase,
          { name: 'paragraphs', label: 'Body text (blank line between paragraphs)', type: 'paragraphs' },
          image('sideImage', 'Side image (empty hides it)'),
          text('sideImageAlt', 'Side image description', { wide: true }),
        ],
      },
      {
        name: 'visionMission',
        type: 'group',
        label: 'Vision & Mission',
        fields: [
          ...aboutPageBase,
          {
            name: 'statements',
            type: 'list',
            label: 'Statements',
            addLabel: 'Add statement',
            newItem: { label: '', body: '' },
            itemLabel: (item, i) => item.label || `Statement ${i + 1}`,
            fields: [text('label', 'Heading'), area('body', 'Text', { rows: 3 })],
          },
        ],
      },
      {
        name: 'values',
        type: 'group',
        label: 'Values',
        fields: [
          ...aboutPageBase,
          {
            name: 'pillars',
            type: 'list',
            label: 'Value pillars',
            addLabel: 'Add pillar',
            newItem: { title: '', body: '' },
            itemLabel: (item, i) => item.title || `Pillar ${i + 1}`,
            fields: [text('title', 'Title'), area('body', 'Text', { rows: 4 })],
          },
        ],
      },
      {
        name: 'corporateStrategies',
        type: 'group',
        label: 'Corporate Strategies',
        fields: [
          ...aboutPageBase,
          area('intro', 'Intro paragraph', { rows: 4 }),
          text('listIntro', 'List heading'),
          { name: 'strategies', label: 'Strategies (blank line between each)', type: 'paragraphs', rows: 12 },
        ],
      },
      {
        name: 'foundation',
        type: 'group',
        label: 'Vrushahi Foundation',
        fields: [
          ...aboutPageBase,
          text('tagline', 'Tagline / quote', { wide: true }),
          { name: 'paragraphs', label: 'Body text (blank line between paragraphs)', type: 'paragraphs' },
          {
            name: 'stats',
            type: 'list',
            label: 'Impact numbers',
            addLabel: 'Add number',
            newItem: { value: '', label: '' },
            itemLabel: (item, i) => (item.value ? `${item.value} ${item.label || ''}` : `Number ${i + 1}`),
            fields: [text('value', 'Number (e.g. 300+)'), text('label', 'Description', { wide: true })],
          },
          text('visionTitle', 'Vision heading'),
          area('vision', 'Vision text', { rows: 3 }),
          text('missionTitle', 'Mission heading'),
          { name: 'mission', label: 'Mission points (one per line)', type: 'lines', rows: 6 },
          text('programsTitle', 'Programmes heading'),
          {
            name: 'programs',
            type: 'list',
            label: 'Programmes',
            addLabel: 'Add programme',
            newItem: { title: '', body: '' },
            itemLabel: (item, i) => item.title || `Programme ${i + 1}`,
            fields: [text('title', 'Programme name'), area('body', 'Description', { rows: 2 })],
          },
          text('websiteUrl', 'Foundation website URL', { help: 'Leave empty to hide the button.' }),
          text('contactEmail', 'Contact email'),
          text('contactPhone', 'Contact phone'),
        ],
      },
    ],
  },

  {
    key: 'groupPage',
    label: 'Group Page',
    preview: '/group',
    description: 'The /group overview page. Division cards come from Divisions Manager.',
    fields: [
      ...seoFields.map((f) => ({ ...f, help: f.name === 'seoDescription' ? COUNT_HELP : undefined })),
      ...pageHeroFields.map((f) => (f.name === 'title' || f.name === 'description' ? { ...f, help: COUNT_HELP } : f)),
      text('clusterEyebrow', 'Small heading above each cluster'),
      text('standaloneEyebrow', 'Small heading — divisions without a cluster'),
      text('standaloneTitle', 'Title — divisions without a cluster'),
    ],
  },

  {
    key: 'contractFarming',
    label: 'Contract Farming',
    preview: '/group/agriculture/contract-farming',
    description: 'The Contract Farming article under Agriculture.',
    fields: [
      text('title', 'Page title'),
      text('eyebrow', 'Small heading above title'),
      STATUS_FIELD,
      area('summary', 'Summary (intro + SEO description)'),
      image('image', 'Banner image'),
      text('imageAlt', 'Banner image description (alt text)', { wide: true }),
      {
        name: 'parent',
        type: 'group',
        label: 'Parent page link',
        fields: [text('label', 'Label'), text('to', 'Link')],
      },
      text('pendingTitle', '“Content pending” notice title', { wide: true }),
      area('pendingMessage', '“Content pending” notice text'),
      {
        name: 'sections',
        type: 'list',
        label: 'Article sections',
        addLabel: 'Add section',
        newItem: { title: '', points: [], pendingNote: '' },
        itemLabel: (item, i) => item.title || `Section ${i + 1}`,
        fields: [
          text('title', 'Section heading', { wide: true }),
          { name: 'points', label: 'Bullet points (one per line)', type: 'lines', rows: 6 },
          area('pendingNote', 'Note shown while there are no bullet points', { rows: 2 }),
        ],
      },
    ],
  },

  {
    key: 'careerPage',
    label: 'Career Page',
    preview: '/career',
    description: 'Text and banner on the Career page. Applications appear under Career Applications.',
    fields: [
      ...seoFields,
      ...pageHeroFields,
      text('whyTitle', 'Left column title'),
      area('whyBody', 'Left column text', { rows: 5, help: COUNT_HELP }),
      { name: 'bullets', label: 'Check-list points (one per line)', type: 'lines', help: COUNT_HELP },
      text('noteLead', 'Note — bold lead'),
      area('noteBody', 'Note — text', { rows: 2 }),
      text('formTitle', 'Form title'),
      text('formSubtitle', 'Form subtitle'),
    ],
  },

  {
    key: 'contactPage',
    label: 'Contact Page',
    preview: '/contact',
    description: 'Text and banner on the Contact page. Phone, email, address and map are under General & Contact.',
    fields: [
      ...seoFields,
      ...pageHeroFields,
      text('detailsTitle', 'Contact details heading'),
      area('detailsIntro', 'Contact details intro', { rows: 2 }),
      text('followLabel', '“Follow us” label'),
      text('formTitle', 'Form title'),
      text('formSubtitle', 'Form subtitle'),
    ],
  },

  {
    key: 'privacyPolicy',
    label: 'Privacy Policy',
    preview: '/privacy-policy',
    description: 'The Privacy Policy page.',
    fields: [
      text('title', 'Title'),
      text('lastUpdated', '“Last updated” label'),
      area('seoDescription', 'SEO description', { rows: 2 }),
      { name: 'content', label: 'Policy text (blank line between paragraphs)', type: 'paragraphs', rows: 16 },
    ],
  },

  {
    key: 'termsAndConditions',
    label: 'Terms & Conditions',
    preview: '/terms-conditions',
    description: 'The Terms & Conditions page.',
    fields: [
      text('title', 'Title'),
      text('lastUpdated', '“Last updated” label'),
      area('seoDescription', 'SEO description', { rows: 2 }),
      { name: 'content', label: 'Terms text (blank line between paragraphs)', type: 'paragraphs', rows: 16 },
    ],
  },
]
