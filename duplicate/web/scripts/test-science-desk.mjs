import test from 'node:test';
import assert from 'node:assert/strict';
import {isSpaceStory,isNatureStory} from '../src/lib/science-desk.mjs';
const a=(title,category,editionRole,slug='new-story')=>({title,category:{title:category},editionRole,slug:{current:slug}});
test('routes reviewed cross-category stories without keyword guesses',()=>{
 assert.equal(isSpaceStory(a('Looking up tonight','Culture','space')),true);
 assert.equal(isNatureStory(a('Life in the north','World','nature')),true);
 assert.equal(isNatureStory(a('Life in the north','World','climate')),true);
 assert.equal(isNatureStory(a('Looking up tonight','Culture','space')),false);
 assert.equal(isSpaceStory(a('Life in the north','World','nature')),false);
 assert.equal(isNatureStory(a('A health success','Health','global')),false);
});
test('legacy and explicitly restored science articles remain listed',()=>{
 assert.equal(isSpaceStory(a('Ancient light','Astronomy')),true);
 assert.equal(isSpaceStory(a('Voyager approaches a milestone','World')),true);
 assert.equal(isNatureStory(a('Life in the north','Conservation')),true);
 assert.equal(isNatureStory(a('Coral reefs face a new threat','World')),true);
 assert.equal(isSpaceStory(a('Looking up tonight','Culture',null,'millet-starry-night-nasa-orion-meteors')),true);
 assert.equal(isNatureStory(a('A new threat','World',null,'inuit-hunters-nunavut-caribou-parasitic-disease')),true);
 assert.equal(isSpaceStory(a('A health success','Health')),false);
});

test('keeps all three recently restored exceptions',()=>{
 assert.equal(isSpaceStory(a('Maintenance','World',null,'iss-cooling-pump-replacement-second-spacewalk-december-2026')),true);
 assert.equal(isNatureStory(a('Seabirds','World',null,'wisdom-albatross-midway-return-december-2026')),true);
 assert.equal(isNatureStory(a('Seagrass','World',null,'thailand-libong-dugongs-seagrass-recovery-evidence')),true);
});
