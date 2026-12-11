import { Studio } from 'sanity';
import config from '../../sanity.config.js';

export default function SanityStudio() {
  return <div className="min-h-screen bg-white"><Studio config={config} /></div>;
}
