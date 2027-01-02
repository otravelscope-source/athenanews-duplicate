import test from 'node:test';
import assert from 'node:assert/strict';
import { layout } from '../src/legacy/views.mjs';
const origin = 'https://athenawomensnews.pages.dev';
const beacon = 'https://static.cloudflareinsights.com/beacon.min.js';
const render = (path, options={}) => layout('<main>ATHENA</main>', {canonical:origin+path,...options});
test('analytics loads once only on public canonical editorial pages', () => {
 process.env.SITE_NOINDEX='false';
 for (const path of ['/','/article/story','/article/story/','/section/health/','/author/example/','/space/','/climate-wildlife/','/library/','/library/book-1/','/watch/','/subscribe/','/reader-privacy/']) {
   const html=render(path);
   assert.equal(html.split(beacon).length-1,1,path);
   assert.match(html,/type="module" src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js" data-cf-beacon='\{"token":"[a-f0-9]{32}"\}'/);
 }
});
test('analytics excluded on reader account, studio, search, errors, API and preview pages',()=>{
 process.env.SITE_NOINDEX='false';
 for(const path of ['/account/','/studio/','/search/','/404/','/api/session','/unknown/','/article/','/article/extra/segments']) assert.ok(!render(path).includes(beacon),path);
 for(const options of [{noindex:true},{canonical:'https://preview.example.test/'},{canonical:''}]) assert.ok(!render('/',options).includes(beacon));
 process.env.SITE_NOINDEX='true'; assert.ok(!render('/article/story/').includes(beacon));
});
