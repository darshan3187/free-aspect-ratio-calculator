async function main() {
  const res = await fetch('https://calculateaspectratio.com/');
  const html = await res.text();
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
  const desc = (html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) || [])[1];
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
  const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
  const h3s = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
  const schemas = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1].trim());
  const links = [...html.matchAll(/<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m => ({
    href: m[1],
    text: m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  }));

  // Extract visible text
  const body = (html.match(/<body[^>]*>([\s\S]*?)<\/body>/i) || ['', html])[1]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  console.log('STATUS:', res.status);
  console.log('TITLE:', title);
  console.log('DESC:', desc);
  console.log('H1s:', h1s);
  console.log('H2s:', h2s);
  console.log('H3s:', h3s);
  console.log('Word count:', body.split(' ').length);
  console.log('Links count:', links.length);
  console.log('Links:', links);
  console.log('Schemas count:', schemas.length);
  schemas.forEach((s, i) => console.log(`Schema ${i}:`, s));
  console.log('\n--- BODY TEXT PREVIEW (first 2500 chars) ---\n', body.slice(0, 2500));
}
main().catch(console.error);
