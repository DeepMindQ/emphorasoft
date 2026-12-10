import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
// Input: Search Console Search Analytics response for identical query/page/country/device dimensions,
// web search, final data, non-overlapping equal-length periods. Only aggregate returned rows.
export function summarise(rows){
 let clicks=0,impressions=0,weighted=0;
 for(const row of rows){const c=row.clicks,i=row.impressions,p=row.position;
 if(!Array.isArray(row.keys)||![c,i,p].every(Number.isFinite)||c<0||i<0||c>i||p<0||(i>0&&p<1))throw Error('Invalid performance row');
 clicks+=c;impressions+=i;weighted+=p*i}
 return {rows:rows.length,clicks,impressions,ctr:impressions?clicks/impressions:null,averagePosition:impressions?weighted/impressions:null}
}
export function compare(previous,current){
 const a=summarise(previous),b=summarise(current);
 const delta=(x,y)=>x===null||y===null?null:y-x;
 const change=(x,y)=>x>0?(y-x)/x:null;
 return {previous:a,current:b,delta:{clicks:b.clicks-a.clicks,impressions:b.impressions-a.impressions,ctr:delta(a.ctr,b.ctr),averagePosition:delta(a.averagePosition,b.averagePosition)},relativeChange:{clicks:change(a.clicks,b.clicks),impressions:change(a.impressions,b.impressions)},limitation:'Returned rows only; anonymised queries, truncation and aggregation may differ from property totals. Average position is not an exact rank.'}
}
if(process.argv[2]==='--test'){
 const fixture=(clicks,impressions,position)=>({keys:['example query','https://example.invalid/','ind','MOBILE'],clicks,impressions,position});
 assert.deepEqual(summarise([]),{rows:0,clicks:0,impressions:0,ctr:null,averagePosition:null});
 const a=summarise([fixture(10,100,2),fixture(5,50,8)]);assert.equal(a.clicks,15);assert.equal(a.impressions,150);assert.equal(a.ctr,.1);assert.equal(a.averagePosition,4);
 const b=compare([fixture(10,100,4)],[fixture(20,200,2)]);assert.equal(b.delta.averagePosition,-2);assert.equal(b.relativeChange.clicks,1);
 assert.throws(()=>summarise([fixture(20,10,1)]));assert.equal(compare([],[]).relativeChange.clicks,null);
 console.log('Organic measurement arithmetic: all 10 assertions passed; synthetic test data only');
}else{
 const [prev,cur,out]=process.argv.slice(2);if(!prev||!cur||!out)throw Error('Usage: node tools/organic-performance.mjs previous.json current.json report.json');
 const a=JSON.parse(await fs.readFile(prev,'utf8')),b=JSON.parse(await fs.readFile(cur,'utf8'));
 if(!Array.isArray(a.rows)||!Array.isArray(b.rows))throw Error('Both files must contain Search Analytics rows arrays');
 const report=compare(a.rows,b.rows);await fs.writeFile(out,JSON.stringify(report,null,2));console.log(JSON.stringify(report));
}
