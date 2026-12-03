import assert from 'node:assert/strict';
import { faces, FONT_FAMILIES, fallbackPreview, fontURLs, getFontFamily } from './src/documents/blocks/helpers/fontFamily';
import { ReaderDocumentSchema } from '@usewaypoint/email-builder';
import { renderHtmlWithMeta } from './src/utils';

assert.equal(faces.size, FONT_FAMILIES.length);
assert.equal(FONT_FAMILIES.filter(face => face.url).length, 1970);
for (const face of FONT_FAMILIES) {
  assert.equal(getFontFamily(face.key),face.value);
  if (face.url) {
    assert.equal(new URL(face.url).origin, 'https://fonts.googleapis.com');
    assert.ok(faces.has(face.fallback!.toUpperCase().replaceAll(' ', '_')));
  }
}
const ids = ['Text','Heading','Button','Html'];
const sample = (key:string) => ({root:{type:'EmailLayout',data:{fontFamily:key,childrenIds:ids}},
  ...Object.fromEntries(ids.map(type=>[type,{type,data:{style:{fontFamily:key},props:{text:'Hello',contents:'Hi'}}}]))});
for(const key of ['SYSTEM_SANS','MODERN_SANS','BOOK_SERIF','GEORGIA','GOOGLE_Libre_Baskerville','GOOGLE_Roboto_Mono']) {
  const saved = JSON.parse(JSON.stringify(sample(key)));
  const parsed = ReaderDocumentSchema.parse(saved);
  for (const outlook of [false,true]) {
    const html = renderHtmlWithMeta(parsed, {rootBlockId:'root',outlook});
    assert.ok(html.includes(faces.get(key)!.value.split(',')[0].replaceAll('"','')),key);
    assert.equal(html.match(/fonts.googleapis.com/g)?.length ?? 0, key.startsWith('GOOGLE_')?1:0);
    assert.ok(html.includes('Hello'));
  }
  const preview = fallbackPreview(saved);
  assert.equal(fontURLs(preview).length,0);
  assert.equal(saved.root.data.fontFamily,key);
}
const multi=sample('GOOGLE_Libre_Baskerville');
multi.Button.data.style.fontFamily='GOOGLE_Roboto_Mono';
assert.equal(fontURLs(multi).length,2);
assert.equal(fallbackPreview(multi).Button.data.style.fontFamily,'COURIER_NEW');
assert.equal(fallbackPreview(multi).root.data.fontFamily,'GEORGIA');
assert.equal(ReaderDocumentSchema.safeParse(sample('unknown')).success,false);
console.log('Passed catalog, schema, rendering, deduplication, Outlook, and fallback tests.');
