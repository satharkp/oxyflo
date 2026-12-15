# OxyFlo content backend: learning guide

## What the pieces do

- **Sanity Studio** at /studio is the editor the OxyFlo team signs into. It has forms for product details, product-category cards, project photos, FAQs, and testimonials.
- **Sanity Content Lake** is the hosted place those published documents and uploaded images are stored.
- **The website** asks Sanity for the published content and renders it. It never receives an editor password or write token.
- **Schemas** in src/studio/schemaTypes.js define the fields and checks shown in the editor. They are like the shape of a form and its saved record.
- **The content connection** in src/studio/content.js performs read-only queries and combines edits with the current website catalogue.

## What is wired up

The site can read published product-category card, product, project, FAQ, and testimonial documents. Category cards control the title, subtitle, description, image, order, and visibility of the three product groups. Product records can be assigned to a primary category and additional categories, so shared fittings can appear with both roofing types. Product documents can include a main image, extra gallery photos, color swatches, and specs. A document with the same slug as a current product/project or the same question as a current FAQ edits that existing entry. New documents are added to the list. Turning off **Show on website** hides the matching entry from every public listing and direct product route after you publish. When Sanity is configured, the site waits for the published visibility list and hides managed content if Sanity cannot be reached, so hidden items never reappear from the bundled catalogue. If Sanity is not configured, the bundled catalogue is used.

The contact form is not part of this first content connection: it currently opens WhatsApp for the visitor to send a message. Saving enquiries privately needs a separate decision about the recipient, storage, and spam protection.

## Connect the client-owned content space

1. The client creates a Sanity project under their organization at [sanity.io/manage](https://www.sanity.io/manage).
2. Copy the project ID and dataset name. Put them in a local .env.local file using the names in .env.example.
3. In Sanity's API settings, allow the local development address and the website's production address as CORS origins (without credentials). Set the published dataset to allow public read access.
4. Add the same two public configuration values to the website host's environment settings, then rebuild/deploy the site.
5. The client opens /studio, signs into Sanity, and publishes their content. Only published records appear on the public site.

The project ID and dataset identify public, published content and may be bundled into the site. Never add an editor password or a Sanity write token to VITE_ variables or frontend code. Sanity handles editor sign-in; its permissions control who may change content.

## Learning the update flow

When the client edits a product and presses **Publish**, Sanity validates and saves that document. The website's content connection requests the published records, and React redraws the catalogue from the returned data. Drafts remain private to signed-in editors. The bundled category cards are used until matching category-card documents have been created in Sanity. The migration script creates those three documents and safely adds missing multi-category assignments to existing products. Run `npm run sanity:migrate -- --apply` once from the project folder to seed them. If a configured content space is temporarily unreachable, the site hides Sanity-managed items until it can confirm their published visibility.

## Current setup status

The local website is connected to your personal Oxyflo Sanity project hsq2bjw9 and its production dataset. Both http://localhost:5173 and https://oxyflo.vercel.app are approved as browser origins without credentials. The content import completed: 10 products, 9 project entries, 7 FAQs, and 32 image assets. No testimonials were added because no real customer quotes were supplied.

The Vercel environment settings have not been changed yet, so the live website is not connected to this personal project. The official OxyFlo project can be connected or migrated into later, after this personal-project setup is reviewed.
