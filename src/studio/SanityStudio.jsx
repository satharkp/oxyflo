import { Studio } from 'sanity';
import config from '../../sanity.config.js';

export default function SanityStudio() {
  return (
    <div
      className="fixed inset-0 z-[100] overflow-hidden bg-white"
      style={{ height: '100dvh', width: '100vw' }}
    >
      <Studio config={config} />
    </div>
  );
}
