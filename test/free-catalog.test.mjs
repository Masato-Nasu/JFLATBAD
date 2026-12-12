import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
const src=await Promise.all(['catalog','figures'].map(n=>readFile(new URL('../src/'+n+'.js',import.meta.url),'utf8')));
const {CATALOG,SELF,SAMPLE_BY_ID,searchSamples,publicationFigure}=runInNewContext(src.join('\n')+'\n({CATALOG,SELF,SAMPLE_BY_ID,searchSamples,publicationFigure})');
test('free archive has 102 unique records including special',()=>{assert.equal(SAMPLE_BY_ID.size,102);assert.equal(new Set([...CATALOG,SELF].map(x=>x.number)).size,102);for(const e of CATALOG){assert.ok(e.claims.length);assert.ok(e.citations.every(id=>SAMPLE_BY_ID.has(id)));assert.ok(publicationFigure(e)?.parts.length>=2);}});
test('new subjects searchable without key',()=>{for(const q of ["鉛筆","椅子","時計","コップ","靴","扉","机","電話","傘立て","電卓","郵便","階段"])assert.ok(searchSamples(q,'all').length>=6);});
