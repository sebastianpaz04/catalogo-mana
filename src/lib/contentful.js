import { createClient } from 'contentful';
export const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
});

export const getProductos = async () => {
    const response = await client.getEntries({
        content_type: 'producto',
    });
    return response.items;
}
export const getProductoBySlug = async (slug) => {
  const response = await client.getEntries({
    content_type: 'producto', 
    'fields.slug': slug,      
    limit: 1,                 
  });

  return response.items.length > 0 ? response.items[0] : null;
};