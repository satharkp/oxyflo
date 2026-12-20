import { CircleHelp, House, Layers, MessageSquareQuote, Package } from 'lucide-react';

export const collections = [
  { type: 'product', title: 'Products', icon: Package, detail: 'Photos, colours and specifications' },
  { type: 'productCategory', title: 'Categories', icon: Layers, detail: 'Product groups and cover images' },
  { type: 'project', title: 'Projects', icon: House, detail: 'Completed roofs and locations' },
  { type: 'testimonial', title: 'Testimonials', icon: MessageSquareQuote, detail: 'Customer quotes and videos' },
  { type: 'faq', title: 'FAQs', icon: CircleHelp, detail: 'Questions and answers' }
];

export function contentStructure(S) {
  return S.list().title('Website content').items(
    collections.map(({ type, title, icon }) => S.documentTypeListItem(type).id(type).title(title).icon(icon))
  );
}
