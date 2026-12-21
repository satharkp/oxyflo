import './theme.css';

const fonts = {
  system: 'system-ui, sans-serif',
  georgia: 'Georgia, "Times New Roman", serif',
  trebuchet: '"Trebuchet MS", "Lucida Sans", sans-serif'
};

function customColour(value, fallback) {
  if (typeof value !== 'string' || !/^#[a-f\d]{6}$/i.test(value)) return undefined;
  return value.toLowerCase() !== fallback ? value : undefined;
}

function scales(device, settings) {
  const values = {};
  for (const [key, size, allowed] of [
    ['text', settings?.textScale, [95, 110]],
    ['heading', settings?.headingScale, [90, 110]],
    ['spacing', settings?.sectionSpacing, [75, 125]]
  ]) {
    if (allowed.includes(size)) values['--of-' + device + '-' + key] = size / 100;
  }
  return values;
}

export default function WebsiteTheme({ settings, className = '', children }) {
  const theme = settings?.theme;
  const devices = settings?.devices;
  const primary = customColour(theme?.primaryColor, '#0e323a');
  const accent = customColour(theme?.accentColor, '#0995c2');
  const width = devices?.desktop?.contentWidth;
  const gutter = devices?.mobile?.gutter;
  // Never pass free-form Studio input to CSS. Missing and incomplete drafts inherit the site defaults.
  const style = {
    ...scales('mobile', devices?.mobile),
    ...scales('desktop', devices?.desktop),
    '--of-primary': primary,
    '--of-accent': accent,
    '--of-content-width': [1120, 1560].includes(width) ? width + 'px' : undefined,
    '--of-gutter': [12, 20, 28].includes(gutter) ? gutter + 'px' : undefined,
    '--of-heading-font': Object.hasOwn(fonts, theme?.headingFont) ? fonts[theme.headingFont] : undefined,
    fontFamily: Object.hasOwn(fonts, theme?.bodyFont) ? fonts[theme.bodyFont] : undefined
  };
  return (
    <div className={'of-site ' + className} style={style}
      data-primary={primary ? '' : undefined} data-accent={accent ? '' : undefined}
      data-heading-font={style['--of-heading-font'] ? '' : undefined}
      data-gutter={style['--of-gutter'] ? '' : undefined}>
      {children}
    </div>
  );
}
