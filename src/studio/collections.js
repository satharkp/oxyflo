import { Eye, CircleHelp, House, Layers, MessageSquareQuote, Package } from 'lucide-react';

export const collections = [
  { type: 'product', title: 'Products', icon: Package, detail: 'Photos, colours and specifications' },
  { type: 'productCategory', title: 'Categories', icon: Layers, detail: 'Product groups and cover images' },
  { type: 'project', title: 'Projects', icon: House, detail: 'Completed roofs and locations' },
  { type: 'testimonial', title: 'Testimonials', icon: MessageSquareQuote, detail: 'Customer quotes, photos and links' },
  { type: 'faq', title: 'FAQs', icon: CircleHelp, detail: 'Questions and answers' }
];

export function documentViews(S, Preview) {
  return [
    S.view.form().title('Edit'),
    ...(Preview ? [S.view.component(Preview).id('preview').title('Live preview').icon(Eye)] : [])
  ];
}

export function contentStructure(S, Preview) {
  return S.list().title('Website content').items([
    S.listItem().singleton('websiteSettings').child(
      S.document().singleton('websiteSettings').views(documentViews(S, Preview))
    ),
    S.divider(),
    ...collections.map(({ type, title, icon }) => S.documentTypeListItem(type).id(type).title(title).icon(icon))
  ]);
}
