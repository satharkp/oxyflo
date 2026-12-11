import { Link } from '../router/Router';

export default function StudioSetup() {
  return (
    <main className="min-h-screen bg-[#f8fafb] px-5 py-16 text-[#0e323a]">
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0785ad]">Website content editor</p>
        <h1 className="mt-3 font-heading text-3xl font-bold">Connect the OxyFlo content space</h1>
        <p className="mt-4 leading-7 text-slate-600">The editor is ready in the code. To connect it to the client’s hosted content, create a Sanity project and add its project ID and dataset to the site’s private environment settings.</p>
        <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-600">
          <li>Create the client-owned project at <a className="font-semibold text-[#0785ad] underline" href="https://www.sanity.io/manage" target="_blank" rel="noreferrer">sanity.io/manage</a>.</li>
          <li>Copy the project ID and dataset name into <code className="rounded bg-slate-100 px-1.5 py-0.5">.env.local</code> and the site host’s environment settings.</li>
          <li>Publish this site, then the client can sign in here and edit published products, projects, FAQs, and testimonials.</li>
        </ol>
        <p className="mt-5 rounded-xl bg-[#f1f8fa] p-4 text-sm leading-6 text-slate-600">A project ID is safe to include in the public site. An editor login or write token is never placed in the website’s public code.</p>
        <Link href="/" className="mt-7 inline-flex min-h-11 items-center rounded-xl bg-[#0e323a] px-5 text-sm font-bold text-white">Return to website</Link>
      </div>
    </main>
  );
}
