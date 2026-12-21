import { useRef, useState } from 'react';
import { Studio, set } from 'sanity';
import { color } from '@sanity/color';
import { usePrefersDark } from '@sanity/ui';
import { buildTheme } from '@sanity/ui/theme';
import { ArrowUpRight, BookOpen, Eye, Images, LayoutDashboard, Send, X } from 'lucide-react';
import WebsitePreview from './WebsitePreview';
import { createConfig } from '../../sanity.config.js';
import logo from '../assets/oxyflo-logo.webp';
import Overview from './Overview';
import './studio.css';

const baseConfig = createConfig(WebsitePreview);

function StudioInput(props) {
  if (props.schemaType.name !== 'string' || !['primaryColor', 'accentColor'].includes(props.path.at(-1))) {
    return props.renderDefault(props);
  }
  return (
    <div className="of-colour">
      <input type="color" aria-label={props.path.at(-1) === 'primaryColor' ? 'Choose primary colour' : 'Choose accent colour'} disabled={props.readOnly}
        value={/^#[a-f0-9]{6}$/i.test(props.value) ? props.value : (props.path.at(-1) === 'primaryColor' ? '#0e323a' : '#0995c2')}
        onChange={event => props.onChange(set(event.target.value))} />
      <div>{props.renderDefault(props)}</div>
    </div>
  );
}

function BrandIcon() {
  return <img className="of-studio-icon" alt="" src="/favicon.svg" />;
}

const theme = buildTheme({
  palette: {
    ...color,
    blue: {
      50: '#effbfe', 100: '#d9f4fb', 200: '#b4e9f7', 300: '#73d7ef', 400: '#28b8df',
      500: '#047b9f', 600: '#066b87', 700: '#06596e', 800: '#0c495a', 900: '#0e323a', 950: '#06171b'
    }
  },
  radius: [0, 3, 5, 8, 12, 16, 24]
});

const config = {
  ...baseConfig,
  form: { components: { input: StudioInput } },
  title: 'OxyFlo Studio',
  icon: BrandIcon,
  theme,
  tools: (tools) => [
    { name: 'home', title: 'Overview', icon: LayoutDashboard, component: Overview },
    ...tools
  ]
};

function StudioHeader() {
  const guide = useRef(null);
  return (
    <header className="of-header">
      <a className="of-brand" href={baseConfig.basePath} aria-label="OxyFlo Studio home">
        <img src={logo} width="384" height="120" alt="OxyFlo" />
        <span>Studio</span>
      </a>
      <div className="of-actions">
        <button type="button" aria-label="Editing guide" aria-haspopup="dialog" onClick={() => guide.current.showModal()}>
          <BookOpen size={17} aria-hidden /><span>Editing guide</span>
        </button>
        <a href="/" target="_blank" rel="noopener noreferrer">
          View website <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <dialog ref={guide} className="of-guide" aria-labelledby="of-guide-title">
        <div className="of-guide-heading">
          <h2 id="of-guide-title">Editing guide</h2>
          <button type="button" aria-label="Close editing guide" onClick={() => guide.current.close()}><X size={20} /></button>
        </div>
        <section>
          <Eye aria-hidden />
          <div><h3>Design and preview</h3><p>Open <strong>Website Design &amp; Settings</strong> from Overview. Use the tabs to customise the site. Select <strong>Live preview</strong> to see a page on mobile or desktop. Publishing applies all changes in this document together.</p></div>
        </section>
        <section>
          <Images aria-hidden />
          <div><h3>Update a product</h3><p>Open Content, then Products. Select a product and use Details, Photos or Specs &amp; colours to make your changes.</p></div>
        </section>
        <section>
          <Eye aria-hidden />
          <div><h3>Hide an item</h3><p>Turn off <strong>Show on website</strong> and publish. You can bring the item back later without uploading it again.</p></div>
        </section>
        <section>
          <Send aria-hidden />
          <div><h3>Publish your changes</h3><p>Studio saves drafts as you work. Select <strong>Publish</strong> when you’re ready, then use <strong>View website</strong> to check the result.</p></div>
        </section>
      </dialog>
    </header>
  );
}

export default function SanityStudio() {
  const [scheme, setScheme] = useState('system');
  const prefersDark = usePrefersDark();
  const appearance = scheme === 'system' ? (prefersDark ? 'dark' : 'light') : scheme;
  return (
    <div className="of-studio" data-appearance={appearance}>
      <StudioHeader />
      <div className="of-workspace">
        <Studio config={config} onSchemeChange={setScheme} />
      </div>
    </div>
  );
}
