var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=`childOk`,r=e=>e.status!==`dead`&&e.status!==`left`,i=e=>e.status===`ok`&&!e.marks.includes(`confined`),a=e=>i(e)&&e.age!==`child`,o=e=>e.tags.includes(n),s=(e,t)=>i(e)&&(e.age!==`child`||o(t));function c(e,t,n){let i=e.assignment?.jobs??{},a=[];for(let o of e.residents){let c=i[o.id];if(c===void 0||c===`rest`||!r(o))continue;let l=e.slots[c];if(!l||!l.exposed||l.room===null||l.disabledDays>0)continue;let u=t.rooms.find(e=>e.id===l.room);u!==void 0&&u.produces===n&&s(o,u)&&a.push({resident:o,room:u})}return a}function l(e,t,n,r,i){let{balance:a}=r,o=a.opening,s=i.int(o.traitsPerResident[0],o.traitsPerResident[1]);return{id:e,nameKey:n,archetype:t.id,origin:i.pick(t.origins),age:t.age,specialties:[...t.specialties],traits:i.shuffle(r.traits.map(e=>e.id)).slice(0,s),health:a.health.start,stress:0,stance:i.int(o.stance[0],o.stance[1]),inner:i.int(o.inner[0],o.inner[1]),innerKnown:!1,suppressed:0,relations:[],marks:[],workpoints:0,status:`ok`,statusDays:0,lastLossDay:null,lastHungryDay:null,lastTunnelSleepDay:null}}var u=e=>/Mult(:|$)/.test(e),d=(e,t)=>t>=e.startDay&&(e.days===void 0||t<e.startDay+e.days);function f(e){return e.modifiers.filter(t=>d(t,e.day))}function p(e,t,n,r){e.modifiers=e.modifiers.filter(e=>e.id!==t.id),e.modifiers.push({...structuredClone(t),source:n,startDay:e.day+(t.startIn??0),factor:r})}function m(e,t){switch(t){case`consumptionMult:food`:case`consumptionMult:oxygen`:return e.consumption?.resource===t.slice(16)?e.consumption.mult:void 0;case`sickness:all`:case`sickness:children`:return e.sickness?.who===t.slice(9)?e.sickness.add:void 0;case`dailyBars:hope`:case`dailyBars:discontent`:case`dailyBars:zeal`:return e.dailyBars?.[t.slice(10)];default:return e[t]}}var h=(e,t)=>1+(e-1)*t;function g(e,t){let n=u(t),r=+!!n;for(let i of f(e)){let e=m(i,t);e!==void 0&&(r=n?r*h(e,i.factor):r+e*i.factor)}return r}var _=(e,t)=>f(e).some(e=>e.unlock===t);function v(e,t){let n=e.residents.filter(r),i=Math.ceil(n.length/t.balance.modifiers.topWorkersDivisor);return n.filter(e=>e.workpoints>0).map((e,t)=>({r:e,i:t})).sort((e,t)=>t.r.workpoints-e.r.workpoints||e.i-t.i).slice(0,i).map(e=>e.r)}function y(e,t,n,r){let i=1,a=null;for(let o of f(e)){let s=o.production;s===void 0||s.rooms!==`all`&&!s.rooms.includes(n)||(s.who!==`topWorkers`||(a??=v(e,t)).includes(r))&&(i*=h(s.mult,o.factor))}return i}function b(e,t,n){let i=e.residents.filter(r);switch(n){case`all`:return i;case`elders`:return i.filter(e=>e.age===`elder`);case`children`:return i.filter(e=>e.age===`child`);case`model`:return i.filter(e=>e.marks.includes(`model`));case`topWorkers`:return v(e,t)}}function x(e){let t=`equal`;for(let n of f(e))n.ration!==void 0&&(t=n.ration);return t}var S=e=>f(e).some(e=>e.eldersGiveUp===!0);function C(e,t,n){let r=n.linkedRooms.filter(e=>t.rooms.find(t=>t.id===e)?.buildable===!0);return r.length===0||Object.values(e.slots).some(e=>e.room!==null&&r.includes(e.room))?1:t.balance.council.linkedRoomMissingFactor}function ee(e,t){for(let n of e.modifiers){let r=t.decisions.find(e=>e.id===n.source);r!==void 0&&(n.factor=C(e,t,r))}}function te(e,t){let n=[];for(let r of e.tunnels)r.a===t?n.push(r.b):r.b===t&&n.push(r.a);return n}function ne(e,t,n){if(t===n)return 0;let r=new Set([t]),i=[t];for(let t=1;i.length>0;t++){let a=[];for(let o of i)for(let i of te(e,o))if(!r.has(i)){if(i===n)return t;r.add(i),a.push(i)}i=a}return 1/0}function re(e,t,n){return ne(e,t,e.fanSlot)>n.oxygen.stuffyDistance}function w(e,t,n){return e.tunnels.filter(e=>!t.has(e.id)&&(n.has(e.a)||n.has(e.b))).map(e=>e.id)}function ie(e,t,n){let r=new Set([n]),i=[n];for(;i.length>0;){let n=i.pop();for(let a of e.tunnels){if(!t.has(a.id))continue;let e=a.a===n?a.b:a.b===n?a.a:void 0;e!==void 0&&!r.has(e)&&(r.add(e),i.push(e))}}return r}var ae=-2,oe=2,se=`damp`,ce=`hoarding`,T=`heal`,le=(e,t,n)=>Math.min(n,Math.max(t,e)),ue=e=>le(e,ae,oe),de=e=>le(e,0,100),fe=1e-9;function pe(e,t,n,i,a){let o=i.balance.bars;if(t<=0){e.bars.discontent=de(e.bars.discontent+t);return}let s=le(Math.floor(e.bars.zeal/10)*o.divertPer10Zeal,0,1),c=e.residents.filter(r),l=(n!==null&&r(n)?n:null)??(c.length>0&&s>0?a.pick(c):null),u=l===null?0:t*s;if(e.bars.discontent=de(e.bars.discontent+t-u),l!==null&&u!==0)for(l.suppressed+=u;l.suppressed>=o.divertedPointsPerInnerStep-fe;)l.suppressed=Math.max(0,l.suppressed-o.divertedPointsPerInnerStep),l.inner=ue(l.inner-1)}function me(e,t){e.bars.discontent=de(t)}function he(e,t,n,r){if(!t.marks.includes(`model`))return;t.marks=t.marks.filter(e=>e!==`model`);let i=n.balance.model;e.bars.hope=de(e.bars.hope+i.fallHope),e.bars.zeal=de(e.bars.zeal+i.fallZeal),r.push({key:`log.model.fall`,vars:{nameKey:t.nameKey},tone:`bad`})}var ge=[`slack`,`sick`,`hoard`,`poster`,`leave`,`riot`,`standUp`];function _e(e,t){let n=t.balance.breakdown;return ge.map(r=>{let i=0;for(let n of e.traits)i+=t.traits.find(e=>e.id===n)?.breakdownWeights[r]??0;return r===`standUp`&&e.inner>=1&&(i*=n.highInnerStandUpMult),(r===`riot`||r===`leave`)&&e.inner<=-1&&(i*=n.lowInnerRiotLeaveMult),r===`riot`&&e.inner>-1&&(i=0),{item:r,weight:i}})}function ve(e,t,n){e.status=`left`,e.statusDays=0,n.push({key:t,vars:{nameKey:e.nameKey},tone:`bad`})}function ye(e,t,n,i){let{balance:a}=t,o=a.breakdown,s=!1;for(let c of e.residents){if(!r(c)||c.stress<a.stress.breakdownAt)continue;let l=_e(c,t),u=l.some(e=>e.weight>0)?n.weighted(l):`slack`;if(c.stress=a.stress.afterBreakdown,s=!0,e.breakdownHappened=!0,he(e,c,t,i),u===`leave`)ve(c,`log.breakdown.leave`,i);else switch(i.push({key:`log.breakdown.${u}`,vars:{nameKey:c.nameKey},tone:u===`standUp`?`good`:`bad`}),u){case`slack`:c.status===`ok`&&(c.status=`slacking`,c.statusDays=o.slackDays);break;case`sick`:c.health=le(c.health+o.sickHealth,0,100),c.status=`sick`,c.statusDays=0;break;case`hoard`:{let t=e.resources;t.food-=Math.min(o.hoardFood,Math.max(0,t.food-t.foodLocked)),e.flags.includes(ce)||e.flags.push(ce),e.hoardingDay=e.day;break}case`poster`:pe(e,o.posterDiscontent,c,t,n);break;case`riot`:pe(e,o.riotDiscontent,c,t,n);break;case`standUp`:e.bars.hope=de(e.bars.hope+o.standUpHope)}}return s}function be(e,t,n,i,a){let o=i.balance.death;t.status=`dead`,t.statusDays=0,e.bars.hope=de(e.bars.hope+o.hope),a.push({key:n,vars:{nameKey:t.nameKey},tone:`bad`}),he(e,t,i,a);for(let n of t.relations){if(n.kind!==`kin`&&n.kind!==`mentor`)continue;let t=e.residents.find(e=>e.id===n.other);t&&r(t)&&(t.stress=le(t.stress+o.relationStress,0,100),t.lastLossDay=e.day)}}var xe=e=>e.reduce((e,t)=>e===null||t.health<e.health?t:e,null);function Se(e,t){let n=e.assignment?.jobs??{};return e.residents.filter(e=>{let i=n[e.id];return r(e)&&i!==void 0&&i!==`rest`&&re(t.map,i,t.balance)})}function Ce(e,t,n,r){e.bars.hope=de(e.bars.hope+g(e,`dailyBars:hope`)),e.bars.zeal=de(e.bars.zeal+g(e,`dailyBars:zeal`));let i=g(e,`dailyBars:discontent`);i!==0&&pe(e,i,null,t,n);for(let n of f(e))if(n.dailyStress!==void 0)for(let r of b(e,t,n.dailyStress.who))r.stress=le(r.stress+n.dailyStress.delta*n.factor,0,100)}function we(e,t,n,i){let{balance:a}=t,o=e.assignment?.jobs??{},s=()=>e.residents.filter(r);Ce(e,t,n,i),e.hoardingDay!==null&&e.day>=e.hoardingDay+a.director.hoardingDays&&(e.flags=e.flags.filter(e=>e!==ce),e.hoardingDay=null);let l=function(e,t){return c(e,t,T).reduce((n,r)=>Math.max(n,y(e,t,r.room.id,r.resident)),0)}(e,t);for(let t of s())e.streaks.oxygenZero>0&&(t.stress+=a.oxygen.zeroStress),o[t.id]===`rest`&&(t.stress-=a.stress.restRelief*g(e,`restMult`)),t.status===`slacking`?(t.statusDays=Math.max(0,t.statusDays-1),t.statusDays===0&&(t.status=`ok`)):t.status===`sick`&&(t.health+=a.health.sickRest+a.health.clinicHeal*l,t.health>=a.health.recoverAt&&(t.status=`ok`,i.push({key:`log.recovered`,vars:{nameKey:t.nameKey},tone:`good`}))),t.health=le(t.health,0,100),t.stress=le(t.stress,0,100);for(let t of s()){if(t.status!==`ok`)continue;let r=o[t.id],s=r!==void 0&&r!==`rest`&&e.slots[r]?.tags.includes(se)===!0,c=a.health.sickChance+(s?a.health.dampSick:0)+g(e,`sickness:all`)+(t.age===`child`?g(e,`sickness:children`):0);n.chance(c)&&(t.status=`sick`,t.statusDays=0,t.health=le(t.health+a.health.sickHealth,0,100),i.push({key:`log.sick`,vars:{nameKey:t.nameKey},tone:`bad`}))}let u=e.bars.zeal;if(u<a.bars.lowZealDrift)for(let e of s())e.stance+=Math.sign(e.inner-e.stance);else if(u>a.bars.highZealPush&&g(e,`gapPush`)>0)for(let e of s())e.stance=ue(e.stance+1);if(ye(e,t,n,i)||e.zealAtDayStart-e.bars.zeal>=a.bars.outburstZealDrop){i.push({key:`log.outburst`,tone:`bad`});for(let r of s()){let i=Math.abs(r.stance-r.inner);r.stance=r.inner,i>0&&pe(e,i*a.bars.outburstDiscontentPerStep,r,t,n)}}for(let n of s())n.health<=a.health.deathAt&&be(e,n,`log.death.health`,t,i);if(e.streaks.oxygenZero>=a.oxygen.zeroDeathAfterDays){let n=Se(e,t),r=xe(n.length>0?n:s());r&&be(e,r,n.length>0?`log.death.oxygen`:`log.death.suffocated`,t,i)}if(e.streaks.foodZero>=a.food.zeroDeathAfterDays){let n=xe(s());n&&be(e,n,`log.death.food`,t,i)}if(e.bars.hope<=0){let e=[...s()].sort((e,t)=>e.inner-t.inner).slice(0,a.hope.zeroGiveUpPerDay);for(let t of e)t.inner<=-1?ve(t,`log.giveUp.leave`,i):(t.status!==`sick`&&(t.status=`slacking`,t.statusDays=a.hope.giveUpSlackDays),i.push({key:`log.giveUp.slack`,vars:{nameKey:t.nameKey},tone:`bad`}))}for(let t of[`hope`,`discontent`,`zeal`])e.bars[t]=de(e.bars[t]);for(let t of e.residents)t.health=le(t.health,0,100),t.stress=le(t.stress,0,100),t.stance=ue(t.stance),t.inner=ue(t.inner)}var Te=`forecast:radiation`,Ee=`disaster:done`,et=(e,t,n)=>Math.min(n,Math.max(t,e));function tt(e){let t=e.disasters[0];if(t===void 0)throw Error(`content has no disaster`);return t}function nt(e,t,n){e.day!==t.balance.disaster.forecastDay||e.flags.includes(`forecast:radiation`)||(e.flags.push(Te),n.push({key:tt(t).forecastEventKey,vars:{days:t.balance.disaster.day-e.day},tone:`bad`}))}function rt(e,t){let n=e.offer;if(n?.kind!==`disaster`)throw Error(`disaster phase without a disaster offer`);let r=tt(t).stages[n.stage];if(r===void 0)throw Error(`disaster has no stage ${n.stage}`);return{stage:n.stage,def:r}}function it(e,t,n){let r=t.map.slots,i=e.assignment?.jobs[n.id];if(i!==void 0&&i!==`rest`){let e=r.find(e=>e.id===i);if(e!==void 0)return e.layer}let a=r.filter(n=>{let r=e.slots[n.id];return r?.exposed===!0&&r.room!==null&&t.rooms.find(e=>e.id===r.room)?.produces===`beds`});return a.length>0?Math.min(...a.map(e=>e.layer)):r.find(e=>e.id===t.map.entranceSlot)?.layer??0}function at(e,t,n,r,i){let a=n.balance.disaster;t.health=et(t.health+a.openerHealth,0,100),i.push({key:`log.disaster.opener`,vars:{nameKey:t.nameKey}}),(r.chance(a.openerDeathChance)||t.health<=n.balance.health.deathAt)&&be(e,t,`log.disaster.opener.death`,n,i)}function ot(e,t,n,i,a){let{balance:o}=t,s=o.disaster,c=e.resources,l=e.residents.filter(r),u=Math.ceil(l.length*s.sealDays*o.oxygen.perPerson*g(e,`consumptionMult:oxygen`)*i),d=Math.floor(o.oxygen.fanOutputAtFull*c.fanEfficiency/100*a*s.sealDays),f=c.oxygen+d,p=Math.max(0,u-f);c.oxygen=et(f-u,0,c.oxygenCap),n.push({key:`log.disaster.seal.oxygen`,vars:{days:s.sealDays,need:u,fan:d,missing:p},tone:p>0?`bad`:`info`});let m=Math.floor(p/s.oxygenPerDeath),h=l.map((n,r)=>({r:n,i:r,layer:it(e,t,n)})).sort((e,t)=>e.layer-t.layer||e.i-t.i).map(e=>e.r);for(let r of h.slice(0,m))be(e,r,`log.disaster.seal.death`,t,n);let _=e.residents.filter(r).length,v=Math.ceil(_*s.sealDays*o.food.perPerson*g(e,`consumptionMult:food`)),y=Math.max(0,v-c.food);c.food=Math.max(0,c.food-v),n.push({key:`log.disaster.seal.food`,vars:{days:s.sealDays,food:v-y,short:y},tone:y>0?`bad`:`info`})}var st={sortieOnce:(e,t,n,i)=>{let o=t.balance.disaster,s=e.residents.filter(e=>r(e)&&a(e)).reduce((e,t)=>e===null||t.stance>e.stance?t:e,null);s===null?i.push({key:`log.disaster.sortie.nobody`,tone:`bad`}):(e.resources.food+=o.sortieFood,i.push({key:`log.disaster.sortie`,vars:{nameKey:s.nameKey,food:o.sortieFood},tone:`good`}),n.chance(o.sortieDeathChance)&&be(e,s,`log.disaster.sortie.death`,t,i))},sealEarly:(e,t,n,r)=>{e.bars.hope=et(e.bars.hope+t.balance.disaster.sealEarlyHope,0,100),r.push({key:`log.disaster.sealEarly`,tone:`bad`})},gatherDeep:(e,t,n,i)=>{let a=t.balance.disaster;for(let t of e.residents.filter(r))t.stress=et(t.stress+a.gatherDeepStress,0,100);i.push({key:`log.disaster.gatherDeep`}),ot(e,t,i,a.gatherDeepMult,0)},stopWorkshops:(e,t,n,r)=>{r.push({key:`log.disaster.stopWorkshops`}),ot(e,t,r,1,t.balance.disaster.stopWorkshopsFanShare)},chooseOpener:(e,t,n,i,a)=>{if(a===void 0||!r(a))throw Error(`chooseOpener needs a living target`);at(e,a,t,n,i)},drawLots:(e,t,n,i)=>{let a=e.residents.filter(r);a.length!==0&&at(e,n.pick(a),t,n,i)}},ct=Object.keys(st);function lt(e,t,n,r,i){let{stage:a,def:o}=rt(e,n),s=o.options[t.index];if(s===void 0)throw Error(`disaster stage ${a} has no option ${t.index}`);let c=st[s.resolve];if(c===void 0)throw Error(`unknown disaster resolve "${s.resolve}"`);let l=t.target===void 0?void 0:e.residents.find(e=>e.id===t.target);if(s.needsTarget===!0&&l===void 0)throw Error(`disaster option ${t.index} needs a target`);c(e,n,r,i,l),a<tt(n).stages.length-1?e.offer={kind:`disaster`,stage:a+1}:(e.offer=null,e.flags.includes(`disaster:done`)||e.flags.push(Ee))}var ut=e=>e.engineeringCrewToday,dt=e=>new Set(Object.entries(e.tunnels).filter(([,e])=>e.open).map(([e])=>e)),ft=e=>new Set(Object.entries(e.slots).filter(([,e])=>e.exposed).map(([e])=>e));function pt(e,t,n){let r=t.map.tunnels.find(e=>e.id===n);if(!r)throw Error(`unknown tunnel "${n}"`);return e.slots[r.a].exposed?e.slots[r.b].exposed?null:r.b:r.a}function mt(e,t){let{digCrew:n,hardRockFastCrew:i}=t.balance.labor,o=e.residents.filter(e=>r(e)&&a(e)).length,s=[];for(let r of w(t.map,dt(e),ft(e))){o>=n&&s.push({type:`dig`,tunnel:r,crew:n});let a=pt(e,t,r);a!==null&&e.slots[a].rock===`hard`&&e.slots[a].rockKnown&&e.tunnels[r].progress===0&&o>=i&&s.push({type:`dig`,tunnel:r,crew:i})}return s}function ht(e,t){return e.residents.filter(e=>r(e)&&a(e)).length<t.balance.labor.reinforceCrew?[]:t.map.slots.filter(t=>{let n=e.slots[t.id];return n.exposed&&n.room!==null&&n.rock===`loose`&&!n.reinforced}).map(e=>({type:`reinforce`,slot:e.id}))}function gt(e,t,n,r,i){let{labor:a}=n.balance,o=e.tunnels[t.tunnel],s=pt(e,n,t.tunnel),c=function(e,t,n){let r=pt(e,t,n);return r===null?`loess`:e.slots[r].rock}(e,n,t.tunnel);if(e.engineeringCrewToday=t.crew,!(c!==`hard`||t.crew*g(e,`digMult`)>=a.hardRockFastCrew)&&o.progress===0){o.progress=1,s!==null&&(e.slots[s].rockKnown=!0),i.push({key:`log.dig.halfway`,vars:{tunnel:t.tunnel}});return}if(o.progress=1,o.open=!0,i.push({key:`log.dig.done`,vars:{tunnel:t.tunnel},tone:`good`}),s===null)return;let l=e.slots[s];l.exposed=!0,l.rockKnown=!0,e.resources.oxygenCap+=n.balance.oxygen.capPerSlot,l.rock===`oldShelter`&&l.room===null&&(l.room=_t(s,n,r),i.push({key:`log.oldShelter.found`,vars:{slot:s},tone:`good`}))}function _t(e,t,n){let r=t.map.slots.find(t=>t.id===e).size,i=t.rooms.filter(e=>e.buildable);if(i.length===0)throw Error(`content has no buildable room for an old shelter`);let a=i.filter(e=>e.sizes.includes(r)&&(e.rocks===void 0||e.rocks.includes(`oldShelter`)));return a.length>0?n.pick(a).id:i[0].id}function vt(e,t,n,i){let{rock:a,production:o}=t.balance;for(let s of t.map.slots){let t=e.slots[s.id];if(t.disabledDays>0){--t.disabledDays;continue}if(t.rock!==`loose`||t.room===null||!t.exposed||t.reinforced||!n.chance(a.looseCollapse+g(e,`collapseRisk`)))continue;t.disabledDays=a.collapseDisabledDays,i.push({key:`log.collapse`,vars:{slot:s.id,days:a.collapseDisabledDays},tone:`bad`});let c=e.assignment?.jobs??{},l=e.residents.filter(e=>r(e)&&c[e.id]===s.id);if(l.length===0)continue;let u=n.pick(l);u.health=Math.max(0,u.health+o.accidentHealth),i.push({key:`log.collapse.injury`,vars:{slot:s.id,nameKey:u.nameKey},tone:`bad`})}}var yt=(e,t,n)=>Math.min(n,Math.max(t,e)),bt=1e-9,xt=(e,t)=>{let n=e.rooms.find(e=>e.id===t);if(!n)throw Error(`unknown room "${t}"`);return n};function St(e,t,n){let r=e.slots[n];return!r||!r.exposed||r.room===null||r.disabledDays>0?null:xt(t,r.room)}var Ct=(e,t)=>e.map.slots.find(e=>e.id===t).size;function wt(e,t){let n=new Set(Object.entries(e.tunnels).filter(([,e])=>e.open).map(([e])=>e));return ie(t.map,n,t.map.entranceSlot).has(t.map.fanSlot)}function Tt(e,t,n){let r=St(e,t,n);return r===null||n===t.map.fanSlot&&!wt(e,t)?0:r.workers[Ct(t,n)]}var Et=e=>Math.max(0,e.resources.food-e.resources.foodLocked),en=e=>e.residents.filter(e=>r(e)&&i(e));function tn(e,t){let n=Math.floor(en(e).length*g(e,`laborMult`)-g(e,`reserveWorkers`));return Math.max(0,n-ut(e))}var nn=(e,t)=>Math.min(tn(e,t),Math.max(0,en(e).filter(a).length-ut(e)));function rn(e,t){let n=t.balance.beds,r=0;for(let i of t.map.slots)St(e,t,i.id)?.produces===`beds`&&(r+=n[i.size]??0);return Math.floor(r*g(e,`bedMult`))}function an(e,t,n){let o=new Map(e.residents.map(e=>[e.id,e])),c=e=>({nameKey:o.get(e)?.nameKey??e}),l=new Map,u=0,d=0;for(let[a,f]of Object.entries(t.jobs)){let t=o.get(a);if(!t||!r(t)||!i(t))return{key:`assign.problem.cannotWork`,vars:c(a)};if(f===`rest`)continue;if(f===n.map.fanSlot&&!wt(e,n))return{key:`assign.problem.fanUnreachable`,vars:{slot:f}};if(e.slots[f]?.exposed!==!0)return{key:`assign.problem.notExposed`,vars:{slot:f}};let p=(l.get(f)??0)+1;if(l.set(f,p),p>Tt(e,n,f))return{key:`assign.problem.noWorkstation`,vars:{slot:f}};if(!s(t,St(e,n,f)))return{key:`assign.problem.childRoom`,vars:{...c(a),slot:f}};u+=1,t.age!==`child`&&(d+=1)}let f=new Set;for(let e of t.overtime){if(f.has(e))return{key:`assign.problem.overtimeTwice`,vars:c(e)};f.add(e);let n=t.jobs[e];if(n===void 0||n===`rest`)return{key:`assign.problem.overtimeNoJob`,vars:c(e)}}let p=new Set,m=t.sortie??[],h=n.balance.sortie.maxPeople;if(m.length>0&&!_(e,`sortie`))return{key:`assign.problem.noSortie`};if(m.length>h)return{key:`assign.problem.sortieMax`,vars:{max:h}};if(t.sortieCount!==void 0){if(!_(e,`lottery`))return{key:`assign.problem.noLottery`};if(m.length>0)return{key:`assign.problem.sortieExclusive`};if(!Number.isInteger(t.sortieCount)||t.sortieCount<1||t.sortieCount>h)return{key:`assign.problem.sortieCount`,vars:{max:h}}}for(let e of m){if(p.has(e))return{key:`assign.problem.sortieTwice`,vars:c(e)};p.add(e);let n=o.get(e);if(!n||!r(n)||!i(n))return{key:`assign.problem.sortieCannotWork`,vars:c(e)};if(!a(n))return{key:`assign.problem.sortieChild`,vars:c(e)};if(e in t.jobs)return{key:`assign.problem.sortieHasJob`,vars:c(e)}}let g=p.size+(t.sortieCount??0),v=tn(e,n);if(u+g>v)return{key:`assign.problem.labour`,vars:{need:u+g,have:v}};let y=nn(e,n);return d+g>y?{key:`assign.problem.adultLabour`,vars:{need:d+g,have:y}}:null}var on=e=>e.vars?`${e.key} ${JSON.stringify(e.vars)}`:e.key;function sn(e,t,n,r){let i=an(e,t,n);if(i!==null)throw Error(`illegal assign: ${on(i)}`);e.assignment=structuredClone(t)}var cn=[`storage`,`zeal`];function ln(e,t){let n=en(e),r={};for(let e of n)r[e.id]=`rest`;let i=tn(e,t),a=nn(e,t),c=t.map.slots.map(n=>({slot:n.id,def:St(e,t,n.id),free:Tt(e,t,n.id)})).filter(e=>e.def?.produces!==void 0&&e.free>0).filter(e=>!cn.includes(e.def.produces)),l=(e,t)=>{let n=e.age!==`child`;r[e.id]!==`rest`||i===0||t.free===0||!s(e,t.def)||n&&a===0||(r[e.id]=t.slot,--t.free,--i,n&&--a)};for(let e of c)for(let t of n)e.def.specialty!==void 0&&t.specialties.includes(e.def.specialty)&&l(t,e);for(let e of c){let t=o(e.def)?[...n.filter(e=>e.age===`child`),...n.filter(e=>e.age!==`child`)]:n;for(let n of t)l(n,e)}return{type:`assign`,jobs:r,overtime:[],study:!1}}function un(e,t){let n=e.assignment;if(n===null)return[];let{production:i,study:a}=t.balance,o=[];for(let c of e.residents){let l=n.jobs[c.id];if(l===void 0||l===`rest`||!r(c))continue;let u=St(e,t,l);if(u===null||!s(c,u))continue;let d=n.overtime.includes(c.id),f=(u.specialty!==void 0&&c.specialties.includes(u.specialty)?i.specialtyMult:1)*(d?i.overtimeMult:1)*(n.study?a.productionMult:1)*y(e,t,u.id,c);o.push({resident:c,slot:l,def:u,factor:f,overtime:d})}return o}function dn(e,t,n,i){let{balance:a,map:o}=t,s=e.resources,c=e.residents.filter(r),l=c.length,u=un(e,t),d=new Map,f=e.slots[o.fanSlot],p=f?.room!=null&&f.disabledDays>0,m=f?.room!=null&&!p,h=m?a.oxygen.fanPower:0,_=a.power.lightingPerFourResidents*Math.ceil(l/4),v=[];for(let e of o.slots){if(e.id===o.fanSlot)continue;let t=u.find(t=>t.slot===e.id);t&&(t.def.power??0)>0&&v.push({slot:e.id,def:t.def,power:t.def.power})}let b=0;for(let e of o.slots){let t=u.filter(t=>t.slot===e.id&&t.def.produces===`power`);b+=Math.floor(t.reduce((e,t)=>e+a.production.bikePower*t.factor,0))}let C=Math.max(0,h-s.battery),ee=m&&b>=C;ee&&(b-=C);let te=b>=_;te&&(b-=_);let ne=new Set;for(let e of v)b>=e.power?b-=e.power:ne.add(e.slot);if(ee){let e=h-C;s.battery-=e-Math.min(b,e)}p?i.push({key:`log.power.fanDisabled`,tone:`bad`}):m&&!ee&&i.push({key:`log.power.fanOff`,tone:`bad`}),te||(e.bars.hope+=a.power.darkHope,i.push({key:`log.power.dark`,tone:`bad`}));for(let e of v)ne.has(e.slot)&&i.push({key:`log.power.roomOff`,vars:{slot:e.slot,roomKey:e.def.nameKey},tone:`bad`});let w=u.filter(e=>!ne.has(e.slot));for(let e of w)e.def.produces===`power`&&d.set(e.resident,a.production.bikePower*e.factor);ee&&(s.oxygen+=Math.floor(a.oxygen.fanOutputAtFull*s.fanEfficiency/100)),s.oxygen-=Math.ceil(l*a.oxygen.perPerson*g(e,`consumptionMult:oxygen`)),s.oxygen=yt(s.oxygen,0,s.oxygenCap);let ie=w.some(e=>e.def.produces===`repair`&&e.slot!==o.fanSlot)?a.fan.workshopRepairMult:1,ae=s.fanEfficiency-a.fan.decayPerDay;for(let e of w){if(e.slot!==o.fanSlot)continue;let t=a.fan.repairPerWorker*e.factor*ie;ae+=t,d.set(e.resident,t)}s.fanEfficiency=yt(ae,0,100);let oe=0;for(let e of o.slots){let t=0;for(let n of w){if(n.slot!==e.id||n.def.produces!==`food`)continue;let r=a.production.mushroomFood*n.factor;t+=r,d.set(n.resident,r)}oe+=Math.floor(t)}if(s.food+=oe,s.foodLocked+=Math.floor(oe*g(e,`foodLock`)),!o.slots.some(n=>St(e,t,n.id)?.produces===`storage`)){let t=Math.max(0,s.food-s.foodLocked);s.food-=Math.floor(t*a.food.spoilageWithoutGranary*g(e,`spoilageMult`))}for(let e of w)d.has(e.resident)||d.set(e.resident,e.factor);let se=a.food.perPerson*g(e,`consumptionMult:food`),ce=x(e),T=S(e)?a.food.elderGiveUpShare:1,le=e=>se*(e.age===`elder`?T:1),ue=Math.max(0,s.food-s.foodLocked),de=Math.ceil(c.reduce((e,t)=>e+le(t),0));s.food-=Math.min(ue,de);let fe=[];if(ue<de){if(ce===`workpoints`){let e=c.map((e,t)=>({r:e,i:t})).sort((e,t)=>(d.get(t.r)??0)-(d.get(e.r)??0)||e.i-t.i).map(e=>e.r),t=ue;for(let n of e)t>=le(n)-bt?t-=le(n):(t=0,fe.push(n))}else fe=c}for(let t of fe)t.health+=a.food.hungryHealth,t.stress+=a.food.hungryStress,t.lastHungryDay=e.day,i.push({key:`log.food.hungry`,vars:{nameKey:t.nameKey},tone:`bad`});for(let n of c.slice(rn(e,t)))n.stress+=a.beds.tunnelSleepStress,n.lastTunnelSleepDay=e.day,i.push({key:`log.beds.tunnel`,vars:{nameKey:n.nameKey},tone:`bad`});for(let e of u)re(o,e.slot,a)&&(e.resident.stress+=a.oxygen.stuffyStress);for(let r of u)r.overtime&&(r.resident.stress+=a.production.overtimeStress,e.bars.zeal<a.production.overtimeNoDiscontentZeal&&pe(e,a.production.overtimeDiscontent,r.resident,t,n));let me=a.production.accidentBase+g(e,`accidentRisk`);for(let e of u)e.def.produces!==void 0&&n.chance(me)&&(e.resident.health+=a.production.accidentHealth,i.push({key:`log.accident`,vars:{nameKey:e.resident.nameKey,slot:e.slot},tone:`bad`}));if(e.assignment?.study===!0){let n=u.filter(e=>e.def.produces===`zeal`).reduce((n,r)=>n+a.study.studyRoomZeal*y(e,t,r.def.id,r.resident),0),r=a.study.zeal+n;e.bars.zeal+=r,i.push({key:`log.study`,vars:{zeal:r}})}let he=0;for(let e of w){if(e.def.produces!==`hope`)continue;let t=a.production.radioHope*e.factor;he+=t,d.set(e.resident,t)}he>0&&(e.bars.hope+=he,i.push({key:`log.radio`,vars:{hope:he},tone:`good`}));for(let t of e.residents)t.workpoints=d.get(t)??0;s.food=Math.max(0,s.food),s.foodLocked=yt(s.foodLocked,0,s.food),s.battery=Math.max(0,s.battery),e.streaks.oxygenZero=s.oxygen<=0?e.streaks.oxygenZero+1:0,e.streaks.foodZero=s.food-s.foodLocked<=0?e.streaks.foodZero+1:0;for(let t of[`hope`,`zeal`])e.bars[t]=yt(e.bars[t],0,100);for(let t of e.residents)t.health=yt(t.health,0,100),t.stress=yt(t.stress,0,100)}function E(e,t,n={}){return(e.i18n.zh[t]??t).replace(/\{(\w+)\}/g,(t,r)=>{let i=n[r];return i===void 0?t:typeof i==`number`?String(Math.round(i)):r.endsWith(`Key`)?e.i18n.zh[i]??i:i})}var fn=(e,t)=>E(t,`ui.assign.problem`,{reason:E(t,e.key,e.vars)}),pn=(e,t,n)=>n.join(E(e,`ui.join.${t}`)),mn=e=>e.residents.filter(r),hn=(e,t,n)=>{let r=e.residents.find(e=>e.id===n);return r===void 0?n??``:E(t,r.nameKey)},gn=(e,t)=>pn(e,`names`,t.specialties.map(t=>E(e,`ui.specialty.${t}`)));function _n(e,t){let n=[E(t,`ui.map`)];for(let r of t.map.slots){let i=e.slots[r.id];if(!i.exposed&&!i.rockKnown)continue;let a=t.rooms.find(e=>e.id===i.room),o=(a?E(t,a.nameKey):i.exposed?E(t,`ui.map.empty`):``)+(i.exposed?``:E(t,`ui.map.unreached`));n.push(E(t,`ui.map.slot`,{slot:r.id,layer:r.layer,sizeKey:`ui.size.${r.size}`,rockKey:i.rockKnown?`ui.rock.${i.rock}`:`ui.rock.unknown`,where:o,disabled:i.disabledDays>0?E(t,`ui.slot.disabled`,{days:i.disabledDays}):``}))}let r=new Set(Object.entries(e.tunnels).filter(([,e])=>e.open).map(([e])=>e)),i=new Set(Object.entries(e.slots).filter(([,e])=>e.exposed).map(([e])=>e)),a=w(t.map,r,i).map(n=>{let r=t.map.tunnels.find(e=>e.id===n),a=i.has(r.a)?i.has(r.b)?null:r.b:r.a,o=a===null?E(t,`ui.map.tunnelLink`,{tunnel:n}):E(t,`ui.map.tunnelTo`,{tunnel:n,slot:a});return e.tunnels[n].progress===1?o+E(t,`ui.map.halfDug`):o});a.length>0&&n.push(E(t,`ui.map.tunnels`,{list:pn(t,`semi`,a)})),n.push(E(t,wt(e,t)?`ui.map.fan.reachable`:`ui.map.fan.unreachable`));let o=t.map.slots.find(t=>e.slots[t.id].rock===`oldShelter`);return o!==void 0&&n.push(E(t,`ui.map.shelterHint`,{layer:o.layer})),n.join(`
`)}function vn(e,t){if(e.phase===`ended`){let n=t.endings.find(t=>t.id===e.ending);return n?[E(t,`ui.ending`,{titleKey:n.titleKey}),E(t,`ui.ending.day`,{day:e.endedDay??e.day}),E(t,n.cardKey)].join(`
`):``}let n=e.offer;if(n===null)return e.phase===`nightTalk`?E(t,`ui.offer.nightTalk`):``;switch(n.kind){case`event`:{let r=t.events.find(e=>e.id===n.event);if(!r)return n.event;let i={resident:hn(e,t,n.resident)};return[E(t,`ui.offer.eventTitle`,{title:E(t,r.titleKey,i)}),E(t,r.textKey,i)].join(`
`)}case`council`:return[E(t,`ui.offer.council`),...n.decisions.flatMap(e=>{let n=t.decisions.find(t=>t.id===e);return[E(t,`ui.offer.councilTitle`,{titleKey:n?.titleKey??e}),...n?[E(t,`ui.offer.councilBody`,{bodyKey:n.bodyKey})]:[]]})].join(`
`);case`arrivals`:return[E(t,`ui.offer.arrivals`,{count:n.residents.length}),...n.residents.map(e=>{let n=t.archetypes.find(t=>t.id===e.archetype),r=E(t,`ui.offer.arrival`,{nameKey:e.nameKey,archetypeKey:n?.nameKey??e.archetype});return e.specialties.length>0&&(r+=E(t,`ui.resident.specialties`,{list:gn(t,e)})),e.status===`sick`&&(r+=E(t,`ui.offer.arrival.sick`)),e.age===`child`&&(r+=E(t,`ui.offer.arrival.child`)),r})].join(`
`);case`lotteryHonor`:return E(t,`ui.offer.lottery`,{name:hn(e,t,n.picked)});case`disaster`:{let e=tt(t).stages[n.stage];return e?E(t,e.textKey):``}}}function yn(e,t,n){switch(e.type){case`skipEngineering`:return E(n,`ui.action.skipEngineering`);case`dig`:return E(n,`ui.action.dig`,{tunnel:e.tunnel,crew:e.crew});case`reinforce`:return E(n,`ui.action.reinforce`,{slot:e.slot});case`build`:{let t=n.rooms.find(t=>t.id===e.room);return E(n,`ui.action.build`,{slot:e.slot,roomKey:t?.nameKey??e.room})}case`assign`:return E(n,`ui.action.assign`);case`sign`:{let r=n.decisions.find(t=>t.id===e.decision)?.titleKey??e.decision;return e.target===void 0?E(n,`ui.action.sign`,{titleKey:r}):E(n,`ui.action.signTarget`,{titleKey:r,name:hn(t,n,e.target)})}case`arrivals`:return E(n,e.accept?`ui.action.arrivals.accept`:`ui.action.arrivals.refuse`);case`nightTalk`:return e.resident===null?E(n,`ui.action.nightTalk.none`):E(n,`ui.action.nightTalk`,{name:hn(t,n,e.resident)});case`chooseOption`:{let r=t.offer,i;if(r?.kind===`lotteryHonor`)i=E(n,e.index===0?`ui.action.lottery.honor`:`ui.action.lottery.redraw`);else if(r?.kind===`event`){let a=n.events.find(e=>e.id===r.event)?.options[e.index];i=a?E(n,a.labelKey,{resident:hn(t,n,r.resident)}):String(e.index)}else if(r?.kind===`disaster`){let t=tt(n).stages[r.stage]?.options[e.index];i=t?E(n,t.labelKey):String(e.index)}else i=String(e.index);return e.target===void 0?i:E(n,`ui.action.target`,{label:i,name:hn(t,n,e.target)})}}}function bn(e){return JSON.stringify(e,(e,t)=>{if(typeof t==`object`&&t&&!Array.isArray(t)){let e=t,n={};for(let t of Object.keys(e).sort())n[t]=e[t];return n}return t})}var xn=18446744073709551615n,Sn=1099511628211n;function Cn(e){let t=14695981039346656037n;for(let n of new TextEncoder().encode(e))t^=BigInt(n),t=t*Sn&xn;return t.toString(16).padStart(16,`0`)}var wn=[0xd8f554a5,0xdf900294,0x4b3201fc,386426335],Tn=class e{constructor(e,t,n,r){this.s01=e,this.s00=t,this.s11=n,this.s10=r}clone(){return new e(this.s01,this.s00,this.s11,this.s10)}next(){let e=this.s00+this.s10|0,t=this.s10^this.s00,n=this.s11^this.s01,r=this.s00,i=this.s01;return this.s00=r<<24^i>>>8^t^t<<16,this.s01=i<<24^r>>>8^n^(n<<16|t>>>16),this.s10=n<<5^t>>>27,this.s11=t<<5^n>>>27,e}jump(){let e=0,t=0,n=0,r=0,i=this.s01,a=this.s00,o=this.s11,s=this.s10;for(let c=0;c!==4;++c){let l=wn[c];for(let c=1;c;c<<=1){l&c&&(e^=i,t^=a,n^=o,r^=s);let u=s^a,d=o^i,f=a,p=i;a=f<<24^p>>>8^u^u<<16,i=p<<24^f>>>8^d^(d<<16|u>>>16),s=d<<5^u>>>27,o=u<<5^d>>>27}}this.s01=e,this.s00=t,this.s11=n,this.s10=r}getState(){return[this.s01,this.s00,this.s11,this.s10]}};function En(e){if(e.length!==4)throw Error(`The state must have been produced by a xoroshiro128plus RandomGenerator`);return new Tn(e[0],e[1],e[2],e[3])}function er(e,t){let n=t>2?~~(4294967296/t)*t:4294967296,r=e.next()+0x80000000;for(;r>=n;)r=e.next()+0x80000000;return r%t}function tr(e,t){if(t<0){let n=-t;e.sign=-1,e.data[0]=~~(n/4294967296),e.data[1]=n>>>0}else e.sign=1,e.data[0]=~~(t/4294967296),e.data[1]=t>>>0;return e}function nr(e,t,n){let r=t.data[1],i=t.data[0],a=t.sign,o=n.data[1],s=n.data[0],c=n.sign;if(e.sign=1,a===1&&c===-1){let t=r+o,n=i+s+ +(t>0xffffffff);return e.data[0]=n>>>0,e.data[1]=t>>>0,e}let l=r,u=i,d=o,f=s;a===-1&&(l=o,u=s,d=r,f=i);let p=0,m=l-d;return m<0&&(p=1,m>>>=0),e.data[0]=u-f-p,e.data[1]=m,e}function rr(e,t,n){let r=n[0]+1;for(t[0]=er(e,r),t[1]=er(e,4294967296);t[0]>=n[0]&&(t[0]!==n[0]||t[1]>=n[1]);)t[0]=er(e,r),t[1]=er(e,4294967296);return t}var ir=2**53-1,ar={sign:1,data:[0,0]},or={sign:1,data:[0,0]},sr={sign:1,data:[0,0]},cr=[0,0];function lr(e,t,n,r){let i=r<=ir?tr(sr,r):nr(sr,tr(ar,n),tr(or,t));return i.data[1]===0xffffffff?(i.data[0]+=1,i.data[1]=0):i.data[1]+=1,rr(e,cr,i.data),cr[0]*4294967296+cr[1]+t}function ur(e,t,n){let r=n-t;return r<=0xffffffff?er(e,r+1)+t:lr(e,t,n,r)}var dr=class{gen;constructor(e){this.gen=En(e.s)}state(){return{s:[...this.gen.getState()]}}int(e,t){return ur(this.gen,e,t)}chance(e){return e<=0?!1:e>=1||this.int(0,999999)<e*1e6}pick(e){if(e.length===0)throw Error(`Rng.pick: empty list`);return e[this.int(0,e.length-1)]}weighted(e){let t=e.reduce((e,t)=>e+Math.max(0,t.weight),0);if(!(t>0))throw Error(`Rng.weighted: no positive weight`);let n=this.int(0,999999999)*(t/1e9),r,i=!1;for(let t of e)if(!(t.weight<=0)){if(r=t.item,i=!0,n<t.weight)return t.item;n-=t.weight}if(!i)throw Error(`Rng.weighted: no positive weight`);return r}shuffle(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=this.int(0,e);[t[e],t[n]]=[t[n],t[e]]}return t}},fr={power:`power`,food:`food`,oxygen:`repair`,beds:`beds`,zeal:`zeal`,hope:`hope`},pr=`caveOk`,mr=`seepOk`,hr=`damp`,gr=(e,t)=>Object.values(e.slots).filter(e=>e.room===t).length,_r=(e,t)=>e.rooms.filter(e=>e.produces===t),vr=(e,t)=>_r(e,fr[t]).filter(e=>e.buildable);function yr(e,t){let{balance:n}=t;if(!_r(t,`power`).map(e=>e.id).some(t=>gr(e,t)>0))return`power`;let i=Math.max(1,e.residents.filter(r).length),a=Et(e)/(i*n.food.perPerson),o=e.resources.oxygen/(i*n.oxygen.perPerson),s=a<=o?`food`:`oxygen`;if(Math.min(a,o)<n.build.scarceDays)return s;if(i>rn(e,t))return`beds`;let{zeal:c,hope:l}=e.bars;return Math.min(c,l)<n.build.scarceBar?l<=c?`hope`:`zeal`:s}function br(e,t,n){let r=t.map.slots.find(e=>e.id===n).size,i=e.slots[n].rock;return t.rooms.filter(n=>n.buildable&&n.sizes.includes(r)&&(n.rocks===void 0||n.rocks.includes(i))&&(i!==`cave`||n.tags.includes(pr))&&gr(e,n.id)<t.balance.build.maxPerType)}var xr=(e,t)=>{let n=e.slots[t];return n.exposed&&n.room===null&&n.disabledDays===0};function Sr(e,t,n){let{build:r}=t.balance,i=yr(e,t),a=new Set(_r(t,fr[i]).map(e=>e.id)),o=new Set;for(let n of e.signed){let r=t.decisions.find(e=>e.id===n);for(let t of r?.linkedRooms??[])gr(e,t)===0&&o.add(t)}let s={},c=new Map;for(let i of t.map.slots){if(!xr(e,i.id))continue;let l=br(e,t,i.id).map(e=>e.id);if(l.length===0)continue;let u=[],d=e=>{if(e.length===0||u.length>=r.offer)return;let t=n.pick(e);return u.push(t),l=l.filter(e=>e!==t),t};r.guaranteeScarceUntilBuilt&&d(l.filter(e=>a.has(e)));let f=d(l.filter(e=>o.has(e)));f!==void 0&&c.set(i.id,f),u.push(...n.shuffle(l).slice(0,Math.max(0,r.offer-u.length))),s[i.id]=n.shuffle(u)}let l=Object.values(s).some(e=>e.some(e=>a.has(e)));if(r.guaranteeScarceUntilBuilt&&!l)for(let i of t.map.slots){let o=s[i.id];if(o===void 0)continue;let l=br(e,t,i.id).map(e=>e.id).filter(e=>a.has(e));if(l.length===0)continue;let u=o.findIndex(e=>e!==c.get(i.id)),d=n.pick(l);u===-1||o.length<r.offer?o.push(d):o[u]=d;break}e.buildOffers=s}function Cr(e,t){if(e.residents.filter(e=>r(e)&&a(e)).length<t.balance.labor.buildCrew)return[];let n=[];for(let r of t.map.slots){let t=e.buildOffers[r.id];if(t!==void 0&&xr(e,r.id))for(let e of t)n.push({type:`build`,slot:r.id,room:e})}return n}function wr(e,t,n,r){let i=n.rooms.find(e=>e.id===t.room);if(!i)throw Error(`unknown room "${t.room}"`);let a=e.slots[t.slot];a.room=t.room,a.rock===`seep`&&!i.tags.includes(mr)&&!a.tags.includes(hr)&&a.tags.push(hr),delete e.buildOffers[t.slot],e.engineeringCrewToday=n.balance.labor.buildCrew,ee(e,n),r.push({key:`log.build.done`,vars:{slot:t.slot,roomKey:i.nameKey},tone:`good`})}var Tr=(e,t,n)=>Math.min(n,Math.max(t,e)),Er=-2,ei=2;function ti(e,t){t.stress!==void 0&&(e.stress=Tr(e.stress+t.stress,0,100)),t.health!==void 0&&(e.health=Tr(e.health+t.health,0,100)),t.inner!==void 0&&(e.inner=Tr(e.inner+t.inner,Er,ei)),t.stance!==void 0&&(e.stance=Tr(e.stance+t.stance,Er,ei))}function ni(e,t,n,i,a,o){let s=e.bars,c=e.resources;for(let l of t){if(l.hope!==void 0&&(s.hope=Tr(s.hope+l.hope,0,100)),l.discontent!==void 0&&pe(e,l.discontent,n.resident??null,i,a),l.zeal!==void 0&&(s.zeal=Tr(s.zeal+l.zeal,0,100)),l.setDiscontent!==void 0&&me(e,l.setDiscontent),l.food!==void 0&&(c.food=Math.max(c.foodLocked,c.food+l.food,0)),l.oxygen!==void 0&&(c.oxygen=Tr(c.oxygen+l.oxygen,0,c.oxygenCap)),l.lockFood!==void 0&&(c.foodLocked+=Math.floor(Math.max(0,c.food-c.foodLocked)*Tr(l.lockFood,0,1))),l.target!==void 0){let t=n.resident;if(t===void 0)throw Error(`effect target needs a resident in the context`);let i=l.target;if(ti(t,i),i.mark!==void 0&&!t.marks.includes(i.mark)&&t.marks.push(i.mark),i.breakRelations===!0){t.relations=[];for(let n of e.residents)n.relations=n.relations.filter(e=>e.other!==t.id)}i.leaves===!0&&r(t)&&(t.status=`left`,t.statusDays=0,o.push({key:`log.leave`,vars:{nameKey:t.nameKey},tone:`bad`}))}if(l.all!==void 0)for(let t of e.residents.filter(r))ti(t,l.all);l.setFlag!==void 0&&!e.flags.includes(l.setFlag)&&e.flags.push(l.setFlag),l.addModifier!==void 0&&p(e,l.addModifier,n.source??l.addModifier.id,n.factor??1),l.followUp!==void 0&&e.pendingFollowUps.push({event:l.followUp.event,day:e.day+l.followUp.inDays,resident:n.resident?.id??null})}}var ri=(e,t)=>e.exclusiveWith===t.id||t.exclusiveWith===e.id,ii=(e,t)=>{let n=e.decisions.find(e=>e.id===t);if(!n)throw Error(`unknown decision "${t}"`);return n};function ai(e,t,n){let{council:r}=t.balance,i=function(e,t){let n=e.signed.map(e=>ii(t,e));return t.decisions.filter(t=>!e.signed.includes(t.id)&&!n.some(e=>ri(e,t)))}(e,t),a=[];for(let t of r.fixed.find(t=>t.day===e.day)?.decisions??[]){let e=i.find(e=>e.id===t);e!==void 0&&a.length<r.offer&&a.push(e)}let o=e=>r.weights[e.id]??1,s=()=>i.filter(e=>o(e)>0&&!a.includes(e)&&!a.some(t=>ri(t,e))),c=e=>{e.length===0||a.length>=r.offer||a.push(n.weighted(e.map(e=>({item:e,weight:o(e)}))))},l=yr(e,t);for(a.some(e=>e.tags.includes(l))||c(s().filter(e=>e.tags.includes(l)));a.length<r.offer&&s().length>0;)c(s());return n.shuffle(a.map(e=>e.id))}function oi(e,t,n,i,a){let o=ii(n,t.decision),s=t.target===void 0?void 0:e.residents.find(e=>e.id===t.target);if(o.needsTarget===`resident`&&(s===void 0||!r(s)))throw Error(`decision "${o.id}" needs a living target resident`);e.signed.push(o.id),a.push({key:`log.sign`,vars:{titleKey:o.titleKey},tone:`info`}),ni(e,o.effects,{...s?{resident:s}:{},source:o.id,factor:C(e,n,o)},n,i,a),ee(e,n),e.offer=null}var si=(e,t,n)=>{let r=e.slots[t];return r!==void 0&&r.exposed&&r.room===n&&r.disabledDays===0};function ci(e,t){let n=t.map.tunnels.filter(t=>e.tunnels[t.id]?.open===!0);return t.combos.filter(t=>{let[r,i]=t.rooms;return n.some(t=>si(e,t.a,r)&&si(e,t.b,i)||si(e,t.a,i)&&si(e,t.b,r))})}function li(e,t,n){let r=ci(e,t);e.modifiers=e.modifiers.filter(e=>!e.source.startsWith(`combo:`));for(let t of r)e.modifiers.push({...structuredClone(t.modifier),id:`combo:${t.id}`,source:`combo:${t.id}`,startDay:e.day,factor:1}),e.combosSeen.includes(t.id)||(e.combosSeen.push(t.id),n.push({key:`log.combo.formed`,vars:{nameKey:t.nameKey},tone:`good`}))}var ui=`patrol`;function di(e,t,n){let i=new Map(t.events.map(e=>[e.id,e])),a=e.residents.filter(r),o=t=>!e.seenEvents.includes(t.id),s=e=>e.options.some(e=>e.effects.some(e=>e.target!==void 0)),c=t=>{let{traitsAny:n,who:r}=t.when;return a.filter(t=>(n===void 0||t.traits.some(e=>n.includes(e)))&&(r?.age===void 0||r.age.includes(t.age))&&(r?.hasKinChild===void 0||fi(e,t)===r.hasKinChild))},l=(e,t)=>{let r=c(e);return r.length===0&&t&&(r=a),r.length===0?(e.when.traitsAny!==void 0||e.when.who!==void 0)&&!t||s(e)?null:{event:e,resident:null}:{event:e,resident:n.pick(r).id}},u=t.events.filter(t=>t.force!==void 0&&t.force.day<=e.day&&o(t)).filter(t=>t.force?.unlessFlag===void 0||!pi(e,t.force.unlessFlag)).sort((e,t)=>(e.force?.day??0)-(t.force?.day??0));for(let e of u){let t=l(e,!0);if(t!==null)return t}for(let t of e.pendingFollowUps){let n=i.get(t.event);if(n===void 0||t.day>e.day||!o(n))continue;let r=t.resident===null?void 0:a.find(e=>e.id===t.resident);if(r!==void 0)return{event:n,resident:r.id};let s=l(n,!0);if(s!==null)return s}let d=function(e,t){let{popDropWindow:n,popDropMin:r}=t.balance.director,i=t=>e.history.find(e=>e.day===t)?.population,a=i(e.day),o=i(e.day-n);return a!==void 0&&o!==void 0&&o-a>=r}(e,t),f=t.events.filter(t=>t.force===void 0&&o(t)&&t.category!==e.lastEventCategory&&!(d&&t.negative===!0&&t.big===!0)&&hi(e,t,a.length)&&c(t).length>0&&(a.length>0||!s(t))).map(n=>({item:n,weight:gi(e,n,t)})).filter(e=>e.weight>0);return f.length===0?null:l(n.weighted(f),!1)}function fi(e,t){return t.relations.some(t=>{if(t.kind!==`kin`)return!1;let n=e.residents.find(e=>e.id===t.other);return n!==void 0&&r(n)&&n.age===`child`})}function pi(e,t){return t===`breakdownHappened`?e.breakdownHappened:e.flags.includes(t)}var mi=(e,[t,n])=>e>=t&&e<=n;function hi(e,t,n){let r=t.when;if(r.day!==void 0&&!mi(e.day,r.day))return!1;let i=new Set(Object.values(e.slots).map(e=>e.room));if(r.rooms?.some(e=>!i.has(e))||r.decisions?.some(t=>!e.signed.includes(t))||r.flags?.some(t=>!pi(e,t))||r.notFlags?.some(t=>pi(e,t))||r.minPopulation!==void 0&&n<r.minPopulation)return!1;for(let[t,n]of Object.entries(r.bars??{}))if(n!==void 0&&!mi(e.bars[t],n))return!1;for(let[t,n]of Object.entries(r.resources??{})){let r=t===`food`?Et(e):e.resources.oxygen;if(n!==void 0&&!mi(r,n))return!1}return!0}function gi(e,t,n){if(t.category!==`theft`)return t.weight;let r=e.flags.includes(`hoarding`)?n.balance.director.hoardingTheftMult:1,i=c(e,n,ui).length>0?n.balance.production.militiaTheftMult:1;return t.weight*g(e,`theftMult`)*r*i}function _i(e,t,n,r,i){let a=e.offer;if(a?.kind!==`event`)throw Error(`event phase without an event offer`);let o=n.events.find(e=>e.id===a.event);if(o===void 0)throw Error(`unknown event ${a.event}`);let s=o.options[t];if(s===void 0)throw Error(`event ${o.id} has no option ${t}`);e.offer=null,e.seenEvents.push(o.id),e.lastEventCategory=o.category,e.pendingFollowUps=e.pendingFollowUps.filter(e=>e.event!==o.id);let c=a.resident===null?void 0:e.residents.find(e=>e.id===a.resident);ni(e,s.effects,{...c?{resident:c}:{},source:o.id},n,r,i)}var vi=e=>Math.min(100,Math.max(0,e));function yi(e,t){return t.age!==`child`&&t.relations.some(t=>{if(t.kind!==`kin`)return!1;let n=e.residents.find(e=>e.id===t.other);return n!==void 0&&n.age===`child`&&r(n)})}function bi(e,t,n,i=[]){let o=e.assignment;if(o===null||o.sortieCount===void 0)return;o.sortie??=[];let s=o.sortie;for(;s.length<o.sortieCount;){let o=e.residents.filter(e=>r(e)&&a(e)&&!s.includes(e.id)&&!i.includes(e.id));if(o.length===0)break;let c=t.pick(o);if(yi(e,c)){e.offer={kind:`lotteryHonor`,picked:c.id,redrawn:i};return}xi(e,c,n)}e.offer=null}function xi(e,t,n){let r=e.assignment;delete r.jobs[t.id],r.overtime=r.overtime.filter(e=>e!==t.id),r.sortie.push(t.id),n.push({key:`log.lottery.drawn`,vars:{nameKey:t.nameKey}})}function Si(e,t,n,r,i){let a=e.offer;if(a?.kind!==`lotteryHonor`)throw Error(`no lottery question open`);let o=e.residents.find(e=>e.id===a.picked);t===0?(xi(e,o,i),bi(e,r,i,a.redrawn)):(pe(e,n.balance.sortie.redrawDiscontent,o,n,r),i.push({key:`log.lottery.redraw`,vars:{nameKey:o.nameKey},tone:`bad`}),bi(e,r,i,[...a.redrawn,o.id]))}function Ci(e,t,n,i){let a=t.balance.sortie;for(let o of e.assignment?.sortie??[]){let s=e.residents.find(e=>e.id===o);if(s===void 0||!r(s))continue;if(n.chance(a.deathChance)){be(e,s,`log.sortie.lost`,t,i);continue}let c=n.int(a.food[0],a.food[1]);e.resources.food+=c,e.resources.fanEfficiency=vi(e.resources.fanEfficiency+a.fanEfficiency),i.push({key:`log.sortie.back`,vars:{nameKey:s.nameKey,food:c,fan:a.fanEfficiency},tone:`good`})}}var wi=`labor`;function Ti(e,t,n){let{arrivals:r}=t.balance,i=new Set(e.residents.map(e=>e.nameKey)),a=e=>t.names[e].filter(e=>!i.has(e)),o=(e,t)=>e.filter(e=>a(e.age).length>t[e.age]),s=n.int(r.min,r.max),c={elder:0,adult:0,child:0},u=[],d=e=>{u.push(e),c[e.a.age]+=1};if(e.day===r.days[0]){let r=function(e,t){return vr(t,yr(e,t))[0]?.specialty??wi}(e,t),i=o(t.archetypes.filter(e=>e.age!==`child`),c).filter(e=>e.specialties.includes(r));i.length>0&&d({a:n.pick(i),sick:!1});let a=o(t.archetypes.filter(e=>e.age===`child`),c),s=o(t.archetypes.filter(e=>e.age===`adult`),c);(s.length===0||a.length>0&&n.int(0,1)===0)&&a.length>0?d({a:n.pick(a),sick:!1}):s.length>0&&d({a:n.pick(s),sick:!0})}for(;u.length<s;){let e=o(t.archetypes,c);if(e.length===0)break;d({a:n.pick(e),sick:!1})}return n.shuffle(u).map((o,s)=>{let c=a(o.a.age),u=n.pick(c);i.add(u);let d=l(`r${e.residents.length+s+1}`,o.a,u,t,n);return o.sick&&(d.status=`sick`,d.health=r.sickHealth),d})}function Ei(e,t,n,i){let a=e.offer;if(a?.kind!==`arrivals`)throw Error(`arrivals answered without an arrivals offer`);let{arrivals:o}=n.balance;if(e.offer=null,!t.accept){e.bars.hope=Math.min(100,Math.max(0,e.bars.hope+o.refuseHope)),i.push({key:`log.arrivals.refused`,vars:{count:a.residents.length},tone:`bad`});return}let s=Math.max(0,o.cap-e.residents.filter(r).length),c=a.residents.slice(0,s);e.residents.push(...c),c.length>0&&i.push({key:`log.arrivals.accepted`,vars:{count:c.length},tone:`info`});let l=a.residents.length-c.length;l>0&&i.push({key:`log.arrivals.overCap`,vars:{count:l},tone:`bad`})}var ea=1,ta=`diary.rumor`;function na(e,t,n,r){let i=e.when,a=n.day-1;return!(i.stress&&(t.stress<i.stress[0]||t.stress>i.stress[1])||i.inner&&(t.inner<i.inner[0]||t.inner>i.inner[1])||i.hungry!==void 0&&t.lastHungryDay===a!==i.hungry||i.tunnelSleep!==void 0&&t.lastTunnelSleepDay===a!==i.tunnelSleep||i.recentLoss!==void 0&&(t.lastLossDay!==null&&n.day-t.lastLossDay<=r.balance.diary.recentLossDays)!==i.recentLoss)}var ra=e=>Object.values(e.when).filter(e=>e!==void 0).length;function ia(e,t,n){let r=n.diary.templates.filter(r=>na(r,t,e,n));if(r.length===0)throw Error(`diary: no template fits ${t.id} on day ${e.day}`);let i=Math.max(...r.map(ra)),a=r.filter(e=>ra(e)===i);return{key:a[Number(BigInt(`0x${Cn(`${e.seed}:${e.day}:${t.id}`)}`)%BigInt(a.length))].textKey,vars:{nameKey:t.nameKey}}}function aa(e,t,n,i,a){if(t.resident===null)return;let o=e.residents.find(e=>e.id===t.resident);if(!o||!r(o))throw Error(`night talk with unknown or absent resident ${t.resident}`);if(a.push(ia(e,o,n)),o.innerKnown=!0,o.stress=Math.max(0,o.stress-n.balance.stress.nightTalkRelief),e.lastNightTalkDay=e.day,e.day!==ea||o.stance!==o.inner)return;let s=e.residents.filter(e=>e!==o&&r(e)&&e.stance!==e.inner);if(s.length===0)return;let c=i.pick(s);c.innerKnown=!0,a.push({key:ta,vars:{nameKey:o.nameKey,otherNameKey:c.nameKey}})}var oa=[`helpedSisterWell`,`sisterWellAid`],sa=100,ca=(e,t)=>e.stance*e.inner<0||Math.abs(e.stance-e.inner)>=t;function la(e,t){let n=e.residents.filter(r);if(n.length===0)return`radioSilent`;if(e.bars.discontent>=sa)return`recall`;if(!e.flags.includes(`disaster:done`))return null;let i=t.balance.endings,a=n.length===e.residents.length;return a&&n.every(e=>ca(e,i.noTruthGap))?`noTruth`:n.every(e=>e.age===`elder`||e.age===`child`)?`lastBlackboard`:oa.every(t=>e.flags.includes(t))?`sisterWell`:a&&e.bars.hope>=i.redFlagHope?`redFlag`:`survivors`}var ua=class extends Error{constructor(e){super(e),this.name=`IllegalActionError`}},da=[`engineering`,`assign`,`event`,`council`,`arrivals`,`nightTalk`],fa=(e,t)=>t.balance.council.days.includes(e),pa=(e,t)=>t.balance.arrivals.days.includes(e),ma={engineering:(e,t,n)=>(Sr(e,t,n),!0),assign:()=>!0,event:function(e,t,n){e.pendingFollowUps=e.pendingFollowUps.filter(t=>!e.seenEvents.includes(t.event));let r=di(e,t,n);return r===null?(e.lastEventCategory=null,!1):(e.offer={kind:`event`,event:r.event.id,resident:r.resident},!0)},council:(e,t,n)=>{if(!fa(e.day,t))return!1;let r=ai(e,t,n);return r.length!==0&&(e.offer={kind:`council`,decisions:r},!0)},arrivals:(e,t,n)=>{if(!pa(e.day,t))return!1;let r=Ti(e,t,n);return r.length!==0&&(e.offer={kind:`arrivals`,residents:r},!0)},nightTalk:()=>!0,disaster:(e,t,n,r)=>(function(e,t,n){let r=e.resources;r.foodLocked>0&&(n.push({key:`log.disaster.foodReleased`,vars:{food:r.foodLocked},tone:`good`}),r.foodLocked=0),e.offer={kind:`disaster`,stage:0}}(e,t,r),!0),ended:e=>(e.offer=null,e.endedDay??=e.day,!0)},ha={engineering:(e,t)=>[{type:`skipEngineering`},...mt(e,t),...ht(e,t),...Cr(e,t)],assign:(e,t)=>e.offer?.kind===`lotteryHonor`?[{type:`chooseOption`,index:0},{type:`chooseOption`,index:1}]:[ln(e,t)],event:(e,t)=>{let n=e.offer;return n?.kind===`event`?(t.events.find(e=>e.id===n.event)?.options??[]).map((e,t)=>({type:`chooseOption`,index:t})):[]},council:function(e,t){if(e.offer?.kind!==`council`)return[];let n=e.residents.filter(r);return e.offer.decisions.flatMap(e=>ii(t,e).needsTarget===`resident`?n.map(t=>({type:`sign`,decision:e,target:t.id})):[{type:`sign`,decision:e}])},arrivals:()=>[{type:`arrivals`,accept:!0},{type:`arrivals`,accept:!1}],nightTalk:function(e){let t={type:`nightTalk`,resident:null};return function(e){let t=g(e,`nightTalkEvery`);return t<=1||e.lastNightTalkDay===null||e.day-e.lastNightTalkDay>=t}(e)?[t,...e.residents.filter(r).map(e=>({type:`nightTalk`,resident:e.id}))]:[t]},disaster:function(e,t){let{def:n}=rt(e,t),i=e.residents.filter(r);return n.options.flatMap((e,t)=>e.needsTarget===!0?i.map(e=>({type:`chooseOption`,index:t,target:e.id})):[{type:`chooseOption`,index:t}])}},ga={engineering:(e,t,n,r,i)=>{t.type===`dig`?gt(e,t,n,r,i):t.type===`reinforce`?function(e,t,n,r,i){e.slots[t.slot].reinforced=!0,e.engineeringCrewToday=n.balance.labor.reinforceCrew,i.push({key:`log.reinforce.done`,vars:{slot:t.slot},tone:`good`})}(e,t,n,r,i):t.type===`build`&&wr(e,t,n,i)},assign:(e,t,n,r,i)=>{t.type===`chooseOption`?Si(e,t.index,n,r,i):(sn(e,t,n,i),bi(e,r,i))},event:(e,t,n,r,i)=>{t.type===`chooseOption`&&_i(e,t.index,n,r,i)},council:(e,t,n,r,i)=>oi(e,t,n,r,i),arrivals:(e,t,n,r,i)=>Ei(e,t,n,i),nightTalk:(e,t,n,r,i)=>aa(e,t,n,r,i),disaster:(e,t,n,r,i)=>{t.type===`chooseOption`&&lt(e,t,n,r,i)}};function _a(e,t,n,i){ee(e,t),li(e,t,i),dn(e,t,n,i),vt(e,t,n,i),we(e,t,n,i),Ci(e,t,n,i),e.day+=1,nt(e,t,i),function(e){e.modifiers=e.modifiers.filter(t=>t.days===void 0||e.day<t.startDay+t.days)}(e),e.zealAtDayStart=e.bars.zeal,e.engineeringCrewToday=0,e.history.push({day:e.day,population:e.residents.filter(r).length})}function va(e,t){return e.phase===`ended`?[]:ha[e.phase](e,t)}function ya(e,t,n){let r=e.phase;if(r===`ended`)throw new ua(`the game has ended`);if(t.type===`assign`){if(r!==`assign`)throw new ua(`assign is not legal in phase ${r}`);if(e.offer!==null)throw new ua(`assign is not legal while a question is open`);let i=an(e,t,n);if(i!==null)throw new ua(`illegal assign: ${on(i)}`)}else{let i=bn(t);if(!va(e,n).some(e=>bn(e)===i))throw new ua(`action ${i} is not legal in phase ${r}`)}let i=structuredClone(e),a=new dr(i.rng),o=[];return ga[r](i,t,n,a,o),i.ending??=la(i,n),(i.ending!==null||i.offer===null)&&ba(i,n,a,o),i.ending??=la(i,n),i.ending!==null&&i.phase!==`ended`&&ba(i,n,a,o),i.rng=a.state(),{state:i,log:o}}function ba(e,t,n,r){for(;;){if(e.ending??=la(e,t),e.ending!==null){e.phase=`ended`,ma.ended(e,t,n,r);return}let i=e.phase,a;if(i===`nightTalk`){if(_a(e,t,n,r),e.ending??=la(e,t),e.ending!==null){e.endedDay=e.day-1;continue}a=e.day>=t.balance.disaster.day?`disaster`:`engineering`}else if(i===`disaster`||i===`ended`)throw Error(`the disaster finished without an ending`);else a=da[da.indexOf(i)+1]??`nightTalk`;if(e.phase=a,ma[a](e,t,n,r))return}}var xa=`masterWorker`,Sa=`educatedYouth`,Ca=4,wa=3;function Ta(e,t){let{balance:n,map:r}=t,i=new dr({s:[...new Tn(-1,~e,e|0,0).getState()]}),a=new Set(r.startOpenTunnels),o={};for(let e of r.tunnels){let t=a.has(e.id);o[e.id]={progress:+!!t,open:t}}let s=ie(r,a,r.entranceSlot),c=r.slots.filter(e=>!e.fixedRoom),u=i.pick(c.filter(e=>e.size===`large`)).id,d=i.pick(c.filter(e=>e.layer===Ca&&e.id!==u)).id,f=n.rock.weights,p=[{item:`loess`,weight:f.loess},{item:`hard`,weight:f.hard},{item:`seep`,weight:f.seep},{item:`loose`,weight:f.loose}],m=new Map;for(let e of c)m.set(e.id,e.id===u?`cave`:e.id===d?`oldShelter`:i.weighted(p));let h=c.filter(e=>e.layer===Ca&&e.id!==d),g=i.pick(h).id,_=i.shuffle(c.filter(e=>e.layer!==Ca).map(e=>e.id)),v=new Set([g,..._.slice(0,n.rock.hiddenBlueprintReveals-1)]),y={};for(let e of r.slots)y[e.id]={rock:m.get(e.id)??`loess`,rockKnown:e.fixedRoom!==void 0||v.has(e.id),exposed:s.has(e.id),room:e.fixedRoom??null,reinforced:!1,disabledDays:0,tags:[]};let b=[i.pick(t.archetypes.filter(e=>e.age===`elder`)),i.pick(t.archetypes.filter(e=>e.age===`child`)),(e=>{let n=t.archetypes.find(t=>t.id===e);if(!n)throw Error(`newGame: archetype "${e}" missing from content`);return n})(xa),...i.shuffle(t.archetypes.filter(e=>e.age===`adult`&&e.id!==xa)).slice(0,wa)],x={elder:i.shuffle(t.names.elder),adult:i.shuffle(t.names.adult),child:i.shuffle(t.names.child)},S=b.map((e,n)=>{let r=x[e.age].shift();if(r===void 0)throw Error(`newGame: names.${e.age} ran out`);return l(`r${n+1}`,e,r,t,i)}),C=(e,t,n)=>{e.relations.push({other:t.id,kind:n}),t.relations.push({other:e.id,kind:n})},[ee,te,ne,...re]=S;C(ee,te,`kin`);let w=re.find(e=>e.archetype===Sa)??i.pick(re);C(ne,w,`mentor`);let ae=re.filter(e=>e!==w);if(C(ae[0],ae[1],`feud`),S.every(e=>e.stance===e.inner)){let e=i.pick(S),t=[],r=n.opening;for(let n=r.inner[0];n<=r.inner[1];n++)n!==e.stance&&t.push(n);e.inner=i.pick(t)}let oe={version:1,seed:e,contentHash:t.hash,rng:i.state(),day:1,phase:`engineering`,resources:{food:n.start.food,foodLocked:0,oxygen:n.start.oxygen,oxygenCap:n.oxygen.capBase+n.oxygen.capPerSlot*s.size,battery:n.start.battery,fanEfficiency:n.start.fanEfficiency},bars:{hope:n.start.hope,discontent:n.start.discontent,zeal:n.start.zeal},slots:y,tunnels:o,residents:S,signed:[],modifiers:[],flags:[],combosSeen:[],seenEvents:[],lastEventCategory:null,pendingFollowUps:[],buildOffers:{},assignment:null,engineeringCrewToday:0,offer:null,streaks:{oxygenZero:0,foodZero:0},history:[{day:1,population:S.length}],breakdownHappened:!1,zealAtDayStart:n.start.zeal,lastNightTalkDay:null,hoardingDay:null,ending:null,endedDay:null};return Sr(oe,t,i),oe.rng=i.state(),oe}var Ea=()=>{let e=null;return{load:()=>e,save:t=>void(e=t),clear:()=>void(e=null)}},eo=class{content;store;current=null;file=null;turns=[];constructor(e,t){this.content=e,this.store=t}get loaded(){return this.current!==null}get state(){if(this.current===null)throw Error(`no game loaded`);return this.current}get seed(){return this.state.seed}start(e){this.file={version:1,seed:e,contentHash:this.content.hash,actions:[]},this.current=Ta(e,this.content),this.turns=[],this.persist()}resume(){this.current=null,this.file=null,this.turns=[];let e=this.store.load(),t;if(e===null)return{ok:!1,reason:`none`};try{t=JSON.parse(e)}catch{return{ok:!1,reason:`badSave`}}if(typeof t!=`object`||!t||t.version!==1||typeof t.seed!=`number`||typeof t.contentHash!=`string`||!Array.isArray(t.actions))return{ok:!1,reason:`badSave`};if(t.contentHash!==this.content.hash)return{ok:!1,reason:`mismatch`};let n=Ta(t.seed,this.content),r=[];for(let[e,i]of t.actions.entries())try{let e=this.apply(n,i);n=e.state,r.push(e.turn)}catch(t){return{ok:!1,reason:`replay`,detail:`${e+1}: ${t instanceof Error?t.message:String(t)}`}}return this.file=t,this.current=n,this.turns=r,{ok:!0}}clear(){this.store.clear(),this.current=null,this.file=null,this.turns=[]}actions(){return va(this.state,this.content)}get editingAssignment(){return this.state.phase===`assign`&&this.state.offer===null}defaultDraft(){return structuredClone(ln(this.state,this.content))}problem(e){let t=an(this.state,e,this.content);return t===null?null:fn(t,this.content)}act(e){if(this.file===null)throw Error(`no game loaded`);let{state:t,turn:n}=this.apply(this.state,e);return this.current=t,this.file.actions.push(structuredClone(e)),this.turns.push(n),this.persist(),n}apply(e,t){let n=e.phase,r=yn(t,e,this.content),{state:i,log:a}=ya(e,t,this.content),o=a.map(e=>({text:E(this.content,e.key,e.vars),tone:e.tone??`info`}));return{state:i,turn:{day:e.day,phase:n,label:r,lines:o}}}persist(){this.file!==null&&this.store.save(JSON.stringify(this.file))}},to=Symbol.for(`yaml.alias`),no=Symbol.for(`yaml.document`),ro=Symbol.for(`yaml.map`),io=Symbol.for(`yaml.pair`),ao=Symbol.for(`yaml.scalar`),oo=Symbol.for(`yaml.seq`),so=Symbol.for(`yaml.node.type`),co=e=>!!e&&typeof e==`object`&&e[so]===to,lo=e=>!!e&&typeof e==`object`&&e[so]===no,uo=e=>!!e&&typeof e==`object`&&e[so]===ro,D=e=>!!e&&typeof e==`object`&&e[so]===io,O=e=>!!e&&typeof e==`object`&&e[so]===ao,fo=e=>!!e&&typeof e==`object`&&e[so]===oo;function k(e){if(e&&typeof e==`object`)switch(e[so]){case ro:case oo:return!0}return!1}function A(e){if(e&&typeof e==`object`)switch(e[so]){case to:case ro:case ao:case oo:return!0}return!1}var po=e=>(O(e)||k(e))&&!!e.anchor,mo=Symbol(`break visit`),ho=Symbol(`skip children`),go=Symbol(`remove node`);function _o(e,t){let n=xo(t);lo(e)?vo(null,e.contents,n,Object.freeze([e]))===go&&(e.contents=null):vo(null,e,n,Object.freeze([]))}_o.BREAK=mo,_o.SKIP=ho,_o.REMOVE=go;function vo(e,t,n,r){let i=So(e,t,n,r);if(A(i)||D(i))return Co(e,r,i),vo(e,i,n,r);if(typeof i!=`symbol`){if(k(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=vo(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===mo)return mo;else i===go&&(t.items.splice(e,1),--e)}}else if(D(t)){r=Object.freeze(r.concat(t));let e=vo(`key`,t.key,n,r);if(e===mo)return mo;e===go&&(t.key=null);let i=vo(`value`,t.value,n,r);if(i===mo)return mo;i===go&&(t.value=null)}}return i}async function yo(e,t){let n=xo(t);lo(e)?await bo(null,e.contents,n,Object.freeze([e]))===go&&(e.contents=null):await bo(null,e,n,Object.freeze([]))}yo.BREAK=mo,yo.SKIP=ho,yo.REMOVE=go;async function bo(e,t,n,r){let i=await So(e,t,n,r);if(A(i)||D(i))return Co(e,r,i),bo(e,i,n,r);if(typeof i!=`symbol`){if(k(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=await bo(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===mo)return mo;else i===go&&(t.items.splice(e,1),--e)}}else if(D(t)){r=Object.freeze(r.concat(t));let e=await bo(`key`,t.key,n,r);if(e===mo)return mo;e===go&&(t.key=null);let i=await bo(`value`,t.value,n,r);if(i===mo)return mo;i===go&&(t.value=null)}}return i}function xo(e){return typeof e==`object`&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function So(e,t,n,r){if(typeof n==`function`)return n(e,t,r);if(uo(t))return n.Map?.(e,t,r);if(fo(t))return n.Seq?.(e,t,r);if(D(t))return n.Pair?.(e,t,r);if(O(t))return n.Scalar?.(e,t,r);if(co(t))return n.Alias?.(e,t,r)}function Co(e,t,n){let r=t[t.length-1];if(k(r))r.items[e]=n;else if(D(r))e===`key`?r.key=n:r.value=n;else if(lo(r))r.contents=n;else{let e=co(r)?`alias`:`scalar`;throw Error(`Cannot replace node with ${e} parent`)}}var wo={"!":`%21`,",":`%2C`,"[":`%5B`,"]":`%5D`,"{":`%7B`,"}":`%7D`},To=e=>e.replace(/[!,[\]{}]/g,e=>wo[e]),Eo=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case`1.1`:this.atNextDocument=!0;break;case`1.2`:this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:`1.2`},this.tags=Object.assign({},e.defaultTags)}return t}add(t,n){this.atNextDocument&&=(this.yaml={explicit:e.defaultYaml.explicit,version:`1.1`},this.tags=Object.assign({},e.defaultTags),!1);let r=t.trim().split(/[ \t]+/),i=r.shift();switch(i){case`%TAG`:{if(r.length!==2&&(n(0,`%TAG directive should contain exactly two parts`),r.length<2))return!1;let[e,t]=r;return this.tags[e]=t,!0}case`%YAML`:{if(this.yaml.explicit=!0,r.length!==1)return n(0,`%YAML directive should contain exactly one part`),!1;let[e]=r;if(e===`1.1`||e===`1.2`)return this.yaml.version=e,!0;{let t=/^\d+\.\d+$/.test(e);return n(6,`Unsupported YAML version ${e}`,t),!1}}default:return n(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e===`!`)return`!`;if(e[0]!==`!`)return t(`Not a valid tag: ${e}`),null;if(e[1]===`<`){let n=e.slice(2,-1);return n===`!`||n===`!!`?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==`>`&&t(`Verbatim tags must end with a >`),n)}let[,n,r]=e.match(/^(.*!)([^!]*)$/s);r||t(`The ${e} tag has no suffix`);let i=this.tags[n];if(i)try{return i+decodeURIComponent(r)}catch(e){return t(String(e)),null}return n===`!`?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(let[t,n]of Object.entries(this.tags))if(e.startsWith(n))return t+To(e.substring(n.length));return e[0]===`!`?e:`!<${e}>`}toString(e){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||`1.2`}`]:[],n=Object.entries(this.tags),r;if(e&&n.length>0&&A(e.contents)){let t={};_o(e.contents,(e,n)=>{A(n)&&n.tag&&(t[n.tag]=!0)}),r=Object.keys(t)}else r=[];for(let[i,a]of n)i===`!!`&&a===`tag:yaml.org,2002:`||e&&!r.some(e=>e.startsWith(a))||t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};Eo.defaultYaml={explicit:!1,version:`1.2`},Eo.defaultTags={"!!":`tag:yaml.org,2002:`};function es(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw Error(t)}return!0}function ts(e){let t=new Set;return _o(e,{Value(e,n){n.anchor&&t.add(n.anchor)}}),t}function ns(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function rs(e,t){let n=[],r=new Map,i=null;return{onAnchor:r=>{n.push(r),i??=ts(e);let a=ns(t,i);return i.add(a),a},setAnchors:()=>{for(let e of n){let t=r.get(e);if(typeof t==`object`&&t.anchor&&(O(t.node)||k(t.node)))t.node.anchor=t.anchor;else{let t=Error(`Failed to resolve repeated object (this should not happen)`);throw t.source=e,t}}},sourceObjects:r}}function is(e,t,n,r){if(r&&typeof r==`object`){if(Array.isArray(r))for(let t=0,n=r.length;t<n;++t){let n=r[t],i=is(e,r,String(t),n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}else if(r instanceof Map)for(let t of Array.from(r.keys())){let n=r.get(t),i=is(e,r,t,n);i===void 0?r.delete(t):i!==n&&r.set(t,i)}else if(r instanceof Set)for(let t of Array.from(r)){let n=is(e,r,t,t);n===void 0?r.delete(t):n!==t&&(r.delete(t),r.add(n))}else for(let[t,n]of Object.entries(r)){let i=is(e,r,t,n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}}return e.call(t,n,r)}function as(e,t,n){if(Array.isArray(e))return e.map((e,t)=>as(e,String(t),n));if(e&&typeof e.toJSON==`function`){if(!n||!po(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=e=>{r.res=e,delete n.onCreate};let i=e.toJSON(t,n);return n.onCreate&&n.onCreate(i),i}return typeof e==`bigint`&&!n?.keep?Number(e):e}var os=class{constructor(e){Object.defineProperty(this,so,{value:e})}clone(){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:n,onAnchor:r,reviver:i}={}){if(!lo(e))throw TypeError(`A document argument is required`);let a={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof n==`number`?n:100},o=as(this,``,a);if(typeof r==`function`)for(let{count:e,res:t}of a.anchors.values())r(t,e);return typeof i==`function`?is(i,{"":o},``,o):o}},ss=class extends os{constructor(e){super(to),this.source=e,Object.defineProperty(this,"tag",{set(){throw Error(`Alias nodes cannot have tags`)}})}resolve(e,t){if(t?.maxAliasCount===0)throw ReferenceError(`Alias resolution is disabled`);let n,r;t?.aliasResolveCache?n=t.aliasResolveCache:(n=[],_o(e,{Node:(e,t)=>{(co(t)||po(t))&&n.push(t)}}),t&&(t.aliasResolveCache=n));for(let e of n){if(e===this)break;e.anchor===this.source&&(r=e)}if(r&&t){let{anchors:e,doc:n,maxAliasCount:i}=t,a=e.get(r);if((a||=(as(r,null,t),e.get(r)))?.res===void 0)throw ReferenceError(`This should not happen: Alias anchor was not resolved?`);if(i>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=cs(n,r,e)),a.count*a.aliasCount>i))throw ReferenceError(`Excessive alias count indicates a resource exhaustion attack`)}return r}toJSON(e,t){if(!t)return{source:this.source};let n=this.resolve(t.doc,t);if(!n){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw ReferenceError(e)}return t.anchors.get(n).res}toString(e,t,n){let r=`*${this.source}`;if(e){if(es(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw Error(e)}if(e.implicitKey)return`${r} `}return r}};function cs(e,t,n){if(co(t)){let r=t.resolve(e),i=n&&r&&n.get(r);return i?i.count*i.aliasCount:0}if(k(t)){let r=0;for(let i of t.items){let t=cs(e,i,n);t>r&&(r=t)}return r}if(D(t)){let r=cs(e,t.key,n),i=cs(e,t.value,n);return Math.max(r,i)}return 1}var ls=e=>!e||typeof e!=`function`&&typeof e!=`object`,j=class extends os{constructor(e){super(ao),this.value=e}toJSON(e,t){return t?.keep?this.value:as(this.value,e,t)}toString(){return String(this.value)}};j.BLOCK_FOLDED=`BLOCK_FOLDED`,j.BLOCK_LITERAL=`BLOCK_LITERAL`,j.PLAIN=`PLAIN`,j.QUOTE_DOUBLE=`QUOTE_DOUBLE`,j.QUOTE_SINGLE=`QUOTE_SINGLE`;var us=`tag:yaml.org,2002:`;function ds(e,t,n){if(t){let e=n.filter(e=>e.tag===t),r=e.find(e=>!e.format)??e[0];if(!r)throw Error(`Tag ${t} not found`);return r}return n.find(t=>t.identify?.(e)&&!t.format)}function fs(e,t,n){if(lo(e)&&(e=e.contents),A(e))return e;if(D(e)){let t=n.schema[ro].createNode?.(n.schema,null,n);return t.items.push(e),t}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<`u`&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:i,onTagObj:a,schema:o,sourceObjects:s}=n,c;if(r&&e&&typeof e==`object`){if(c=s.get(e))return c.anchor??(c.anchor=i(e)),new ss(c.anchor);c={anchor:null,node:null},s.set(e,c)}t?.startsWith(`!!`)&&(t=us+t.slice(2));let l=ds(e,t,o.tags);if(!l){if(e&&typeof e.toJSON==`function`&&(e=e.toJSON()),!e||typeof e!=`object`){let t=new j(e);return c&&(c.node=t),t}l=e instanceof Map?o[ro]:Symbol.iterator in Object(e)?o[oo]:o[ro]}a&&(a(l),delete n.onTagObj);let u=l?.createNode?l.createNode(n.schema,e,n):typeof l?.nodeClass?.from==`function`?l.nodeClass.from(n.schema,e,n):new j(e);return t?u.tag=t:l.default||(u.tag=l.tag),c&&(c.node=u),u}function ps(e,t,n){let r=n;for(let e=t.length-1;e>=0;--e){let n=t[e];if(typeof n==`number`&&Number.isInteger(n)&&n>=0){let e=[];e[n]=r,r=e}else r=new Map([[n,r]])}return fs(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw Error(`This should not happen, please report a bug.`)},schema:e,sourceObjects:new Map})}var ms=e=>e==null||typeof e==`object`&&!!e[Symbol.iterator]().next().done,hs=class extends os{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(t=>A(t)||D(t)?t.clone(e):t),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(ms(e))this.add(t);else{let[n,...r]=e,i=this.get(n,!0);if(k(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(n,ps(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}deleteIn(e){let[t,...n]=e;if(n.length===0)return this.delete(t);let r=this.get(t,!0);if(k(r))return r.deleteIn(n);throw Error(`Expected YAML collection at ${t}. Remaining path: ${n}`)}getIn(e,t){let[n,...r]=e,i=this.get(n,!0);return r.length===0?!t&&O(i)?i.value:i:k(i)?i.getIn(r,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!D(t))return!1;let n=t.value;return n==null||e&&O(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(e){let[t,...n]=e;if(n.length===0)return this.has(t);let r=this.get(t,!0);return k(r)?r.hasIn(n):!1}setIn(e,t){let[n,...r]=e;if(r.length===0)this.set(n,t);else{let e=this.get(n,!0);if(k(e))e.setIn(r,t);else if(e===void 0&&this.schema)this.set(n,ps(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}},gs=e=>e.replace(/^(?!$)(?: $)?/gm,`#`);function _s(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var vs=(e,t,n)=>e.endsWith(`
`)?_s(n,t):n.includes(`
`)?`
`+_s(n,t):(e.endsWith(` `)?``:` `)+n,ys=`flow`,bs=`block`,xs=`quoted`;function Ss(e,t,n=`flow`,{indentAtStart:r,lineWidth:i=80,minContentWidth:a=20,onFold:o,onOverflow:s}={}){if(!i||i<0)return e;i<a&&(a=0);let c=Math.max(1+a,1+i-t.length);if(e.length<=c)return e;let l=[],u={},d=i-t.length;typeof r==`number`&&(r>i-Math.max(2,a)?l.push(0):d=i-r);let f,p,m=!1,h=-1,g=-1,_=-1;n===`block`&&(h=Cs(e,h,t.length))!==-1&&(d=h+c);for(let r;r=e[h+=1];){if(n===`quoted`&&r===`\\`){switch(g=h,e[h+1]){case`x`:h+=3;break;case`u`:h+=5;break;case`U`:h+=9;break;default:h+=1}_=h}if(r===`
`)n===`block`&&(h=Cs(e,h,t.length)),d=h+t.length+c,f=void 0;else{if(r===` `&&p&&p!==` `&&p!==`
`&&p!==`	`){let t=e[h+1];t&&t!==` `&&t!==`
`&&t!==`	`&&(f=h)}if(h>=d){if(f)l.push(f),d=f+c,f=void 0;else if(n===`quoted`){for(;p===` `||p===`	`;)p=r,r=e[h+=1],m=!0;let t=h>_+1?h-2:g-1;if(u[t])return e;l.push(t),u[t]=!0,d=t+c,f=void 0}else m=!0}}p=r}if(m&&s&&s(),l.length===0)return e;o&&o();let v=e.slice(0,l[0]);for(let r=0;r<l.length;++r){let i=l[r],a=l[r+1]||e.length;i===0?v=`
${t}${e.slice(0,a)}`:(n===`quoted`&&u[i]&&(v+=`${e[i]}\\`),v+=`
${t}${e.slice(i+1,a)}`)}return v}function Cs(e,t,n){let r=t,i=t+1,a=e[i];for(;a===` `||a===`	`;)if(t<i+n)a=e[++t];else{do a=e[++t];while(a&&a!==`
`);r=t,i=t+1,a=e[i]}return r}var ws=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Ts=e=>/^(%|---|\.\.\.)/m.test(e);function Es(e,t,n){if(!t||t<0)return!1;let r=t-n,i=e.length;if(i<=r)return!1;for(let t=0,n=0;t<i;++t)if(e[t]===`
`){if(t-n>r)return!0;if(n=t+1,i-n<=r)return!1}return!0}function ec(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,i=t.options.doubleQuotedMinMultiLineLength,a=t.indent||(Ts(e)?`  `:``),o=``,s=0;for(let e=0,t=n[e];t;t=n[++e])if(t===` `&&n[e+1]===`\\`&&n[e+2]===`n`&&(o+=n.slice(s,e)+`\\ `,s=e+=1,t=`\\`),t===`\\`)switch(n[e+1]){case`u`:{o+=n.slice(s,e);let t=n.substr(e+2,4);switch(t){case`0000`:o+=`\\0`;break;case`0007`:o+=`\\a`;break;case`000b`:o+=`\\v`;break;case`001b`:o+=`\\e`;break;case`0085`:o+=`\\N`;break;case`00a0`:o+=`\\_`;break;case`2028`:o+=`\\L`;break;case`2029`:o+=`\\P`;break;default:t.substr(0,2)===`00`?o+=`\\x`+t.substr(2):o+=n.substr(e,6)}e+=5,s=e+1}break;case`n`:if(r||n[e+2]===`"`||n.length<i)e+=1;else{for(o+=n.slice(s,e)+`

`;n[e+2]===`\\`&&n[e+3]===`n`&&n[e+4]!==`"`;)o+=`
`,e+=2;o+=a,n[e+2]===` `&&(o+=`\\`),e+=1,s=e+1}break;default:e+=1}return o=s?o+n.slice(s):n,r?o:Ss(o,a,xs,ws(t,!1))}function tc(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return ec(e,t);let n=t.indent||(Ts(e)?`  `:``),r=`'`+e.replace(/'/g,`''`).replace(/\n+/g,`$&
${n}`)+`'`;return t.implicitKey?r:Ss(r,n,ys,ws(t,!1))}function nc(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=ec;else{let t=e.includes(`"`),i=e.includes(`'`);r=t&&!i?tc:i&&!t?ec:n?tc:ec}return r(e,t)}var rc;try{rc=RegExp(`(^|(?<!
))
+(?!
|$)`,`g`)}catch{rc=/\n+(?!\n|$)/g}function ic({comment:e,type:t,value:n},r,i,a){let{blockQuote:o,commentString:s,lineWidth:c}=r.options;if(!o||/\n[\t ]+$/.test(n))return nc(n,r);let l=r.indent||(r.forceBlockIndent||Ts(n)?`  `:``),u=o===`literal`?!0:o===`folded`||t===j.BLOCK_FOLDED?!1:t===j.BLOCK_LITERAL||!Es(n,c,l.length),d,f;if(!n)return u?`|
`:`>
`;for(f=n.length;f>0;--f){let e=n[f-1];if(e!==`
`&&e!==`	`&&e!==` `)break}let p=n.substring(f),m=p.indexOf(`
`);m===-1?d=`-`:n===p||m!==p.length-1?(d=`+`,a&&a()):d=``,p&&=(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p.replace(rc,`$&${l}`));let h=!1,g,_=-1;for(g=0;g<n.length;++g){let e=n[g];if(e===` `)h=!0;else if(e===`
`)_=g;else break}let v=n.substring(0,_<g?_+1:g);v&&=(n=n.substring(v.length),v.replace(/\n+/g,`$&${l}`));let y=(h?l?`2`:`1`:``)+d;if(e&&(y+=` `+s(e.replace(/ ?[\r\n]+/g,` `)),i&&i()),!u){let e=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,`$1$2`).replace(/\n+/g,`$&${l}`),i=!1,a=ws(r,!0);o!==`folded`&&t!==j.BLOCK_FOLDED&&(a.onOverflow=()=>{i=!0});let s=Ss(`${v}${e}${p}`,l,bs,a);if(!i)return`>${y}
${l}${s}`}return n=n.replace(/\n+/g,`$&${l}`),`|${y}
${l}${v}${n}${p}`}function ac(e,t,n,r){let{type:i,value:a}=e,{actualString:o,implicitKey:s,indent:c,indentStep:l,inFlow:u}=t;if(s&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return nc(a,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return s||u||!a.includes(`
`)?nc(a,t):ic(e,t,n,r);if(!s&&!u&&i!==j.PLAIN&&a.includes(`
`))return ic(e,t,n,r);if(Ts(a)){if(c===``)return t.forceBlockIndent=!0,ic(e,t,n,r);if(s&&c===l)return nc(a,t)}let d=a.replace(/\n+/g,`$&
${c}`);if(o){let e=e=>e.default&&e.tag!==`tag:yaml.org,2002:str`&&e.test?.test(d),{compat:n,tags:r}=t.doc.schema;if(r.some(e)||n?.some(e))return nc(a,t)}return s?d:Ss(d,c,ys,ws(t,!1))}function oc(e,t,n,r){let{implicitKey:i,inFlow:a}=t,o=typeof e.value==`string`?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==j.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=j.QUOTE_DOUBLE);let c=e=>{switch(e){case j.BLOCK_FOLDED:case j.BLOCK_LITERAL:return i||a?nc(o.value,t):ic(o,t,n,r);case j.QUOTE_DOUBLE:return ec(o.value,t);case j.QUOTE_SINGLE:return tc(o.value,t);case j.PLAIN:return ac(o,t,n,r);default:return null}},l=c(s);if(l===null){let{defaultKeyType:e,defaultStringType:n}=t.options,r=i&&e||n;if((l=c(r))===null)throw Error(`Unsupported default string type ${r}`)}return l}function sc(e,t){let n=Object.assign({blockQuote:!0,commentString:gs,defaultKeyType:null,defaultStringType:`PLAIN`,directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:`false`,flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:`null`,simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:`true`,verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case`block`:r=!1;break;case`flow`:r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?` `:``,indent:``,indentStep:typeof n.indent==`number`?` `.repeat(n.indent):`  `,inFlow:r,options:n}}function cc(e,t){if(t.tag){let n=e.filter(e=>e.tag===t.tag);if(n.length>0)return n.find(e=>e.format===t.format)??n[0]}let n,r;if(O(t)){r=t.value;let i=e.filter(e=>e.identify?.(r));if(i.length>1){let e=i.filter(e=>e.test);e.length>0&&(i=e)}n=i.find(e=>e.format===t.format)??i.find(e=>!e.format)}else r=t,n=e.find(e=>e.nodeClass&&r instanceof e.nodeClass);if(!n){let e=r?.constructor?.name??(r===null?`null`:typeof r);throw Error(`Tag not resolved for ${e} value`)}return n}function lc(e,t,{anchors:n,doc:r}){if(!r.directives)return``;let i=[],a=(O(e)||k(e))&&e.anchor;a&&es(a)&&(n.add(a),i.push(`&${a}`));let o=e.tag??(t.default?null:t.tag);return o&&i.push(r.directives.tagString(o)),i.join(` `)}function uc(e,t,n,r){if(D(e))return e.toString(t,n,r);if(co(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw TypeError(`Cannot stringify circular structure without alias nodes`);t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let i,a=A(e)?e:t.doc.createNode(e,{onTagObj:e=>i=e});i??=cc(t.doc.schema.tags,a);let o=lc(a,i,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof i.stringify==`function`?i.stringify(a,t,n,r):O(a)?oc(a,t,n,r):a.toString(t,n,r);return o?O(a)||s[0]===`{`||s[0]===`[`?`${o} ${s}`:`${o}
${t.indent}${s}`:s}function dc({key:e,value:t},n,r,i){let{allNullValues:a,doc:o,indent:s,indentStep:c,options:{commentString:l,indentSeq:u,simpleKeys:d}}=n,f=A(e)&&e.comment||null;if(d){if(f)throw Error(`With simple keys, key nodes cannot have comments`);if(k(e)||!A(e)&&typeof e==`object`)throw Error(`With simple keys, collection cannot be used as a key value`)}let p=!d&&(!e||f&&t==null&&!n.inFlow||k(e)||(O(e)?e.type===j.BLOCK_FOLDED||e.type===j.BLOCK_LITERAL:typeof e==`object`));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(d||!a),indent:s+c});let m=!1,h=!1,g=uc(e,n,()=>m=!0,()=>h=!0),_,v,y;if(!p&&!n.inFlow&&g.length>1024){if(d)throw Error(`With simple keys, single line scalar must not span more than 1024 characters`);p=!0}if(n.inFlow){if(a||t==null)return m&&r&&r(),g===``?`?`:p?`? ${g}`:g}else if(a&&!d||t==null&&p)return g=`? ${g}`,f&&!m?g+=vs(g,n.indent,l(f)):h&&i&&i(),g;m&&(f=null),p?(f&&(g+=vs(g,n.indent,l(f))),g=`? ${g}
${s}:`):(g=`${g}:`,f&&(g+=vs(g,n.indent,l(f)))),A(t)?(_=!!t.spaceBefore,v=t.commentBefore,y=t.comment):(_=!1,y=v=null,t&&typeof t==`object`&&(t=o.createNode(t))),n.implicitKey=!1,!p&&!f&&O(t)&&(n.indentAtStart=g.length+1),h=!1,!u&&c.length>=2&&!n.inFlow&&!p&&fo(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let b=!1,x=uc(t,n,()=>b=!0,()=>h=!0),S=` `;if(f||_||v){if(S=_?`
`:``,v){let e=l(v);S+=`
${_s(e,n.indent)}`}x===``&&!n.inFlow?S===`
`&&y&&(S=`

`):S+=`
${n.indent}`}else if(!p&&k(t)){let e=x[0],r=x.indexOf(`
`),i=r!==-1,a=n.inFlow??t.flow??t.items.length===0;if(i||!a){let t=!1;if(i&&(e===`&`||e===`!`)){let n=x.indexOf(` `);e===`&`&&n!==-1&&n<r&&x[n+1]===`!`&&(n=x.indexOf(` `,n+1)),(n===-1||r<n)&&(t=!0)}t||(S=`
${n.indent}`)}}else(x===``||x[0]===`
`)&&(S=``);return g+=S+x,n.inFlow?b&&r&&r():y&&!b?g+=vs(g,n.indent,l(y)):h&&i&&i(),g}function fc(e,t){(e===`debug`||e===`warn`)&&console.warn(t)}var pc=`<<`,mc={identify:e=>e===pc||typeof e==`symbol`&&e.description===pc,default:`key`,tag:`tag:yaml.org,2002:merge`,test:/^<<$/,resolve:()=>Object.assign(new j(Symbol(pc)),{addToJSMap:gc}),stringify:()=>pc},hc=(e,t)=>(mc.identify(t)||O(t)&&(!t.type||t.type===j.PLAIN)&&mc.identify(t.value))&&e?.doc.schema.tags.some(e=>e.tag===mc.tag&&e.default);function gc(e,t,n){let r=vc(e,n);if(fo(r))for(let n of r.items)_c(e,t,n);else if(Array.isArray(r))for(let n of r)_c(e,t,n);else _c(e,t,r)}function _c(e,t,n){let r=vc(e,n);if(!uo(r))throw Error(`Merge sources must be maps or map aliases`);let i=r.toJSON(null,e,Map);for(let[e,n]of i)t instanceof Map?t.has(e)||t.set(e,n):t instanceof Set?t.add(e):Object.prototype.hasOwnProperty.call(t,e)||Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0});return t}function vc(e,t){return e&&co(t)?t.resolve(e.doc,e):t}function yc(e,t,{key:n,value:r}){if(A(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(hc(e,n))gc(e,t,r);else{let i=as(n,``,e);if(t instanceof Map)t.set(i,as(r,i,e));else if(t instanceof Set)t.add(i);else{let a=bc(n,i,e),o=as(r,a,e);a in t?Object.defineProperty(t,a,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[a]=o}}return t}function bc(e,t,n){if(t===null)return``;if(typeof t!=`object`)return String(t);if(A(e)&&n?.doc){let t=sc(n.doc,{});t.anchors=new Set;for(let e of n.anchors.keys())t.anchors.add(e.anchor);t.inFlow=!0,t.inStringifyKey=!0;let r=e.toString(t);if(!n.mapKeyWarned){let e=JSON.stringify(r);e.length>40&&(e=e.substring(0,36)+`..."`),fc(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function xc(e,t,n){return new Sc(fs(e,void 0,n),fs(t,void 0,n))}var Sc=class e{constructor(e,t=null){Object.defineProperty(this,so,{value:io}),this.key=e,this.value=t}clone(t){let{key:n,value:r}=this;return A(n)&&(n=n.clone(t)),A(r)&&(r=r.clone(t)),new e(n,r)}toJSON(e,t){return yc(t,t?.mapAsMap?new Map:{},this)}toString(e,t,n){return e?.doc?dc(this,e,t,n):JSON.stringify(this)}};function Cc(e,t,n){return(t.inFlow??e.flow?Tc:wc)(e,t,n)}function wc({comment:e,items:t},n,{blockItemPrefix:r,flowChars:i,itemIndent:a,onChompKeep:o,onComment:s}){let{indent:c,options:{commentString:l}}=n,u=Object.assign({},n,{indent:a,type:null}),d=!1,f=[],p;for(let e=0;e<t.length;++e){let i=t[e],o=null;if(A(i))!d&&i.spaceBefore&&f.push(``),Ec(n,f,i.commentBefore,d),i.comment&&(o=i.comment);else if(D(i)){let e=A(i.key)?i.key:null;e&&(!d&&e.spaceBefore&&f.push(``),Ec(n,f,e.commentBefore,d))}d=!1;let s=uc(i,u,()=>o=null,()=>d=!0);o&&(s+=vs(s,a,l(o))),d&&o&&(d=!1),f.push(r+s)}if(f.length===0)p=i.start+i.end;else{p=f[0];for(let e=1;e<f.length;++e){let t=f[e];p+=t?`
${c}${t}`:`
`}}return e?(p+=`
`+_s(l(e),c),s&&s()):d&&o&&o(),p}function Tc({items:e},t,{flowChars:n,itemIndent:r}){let{indent:i,indentStep:a,flowCollectionPadding:o,options:{commentString:s}}=t;r+=a;let c=Object.assign({},t,{indent:r,inFlow:!0,type:null}),l=!1,u=0,d=[];for(let n=0;n<e.length;++n){let i=e[n],a=null;if(A(i))i.spaceBefore&&d.push(``),Ec(t,d,i.commentBefore,!1),i.comment&&(a=i.comment);else if(D(i)){let e=A(i.key)?i.key:null;e&&(e.spaceBefore&&d.push(``),Ec(t,d,e.commentBefore,!1),e.comment&&(l=!0));let n=A(i.value)?i.value:null;n?(n.comment&&(a=n.comment),n.commentBefore&&(l=!0)):i.value==null&&e?.comment&&(a=e.comment)}a&&(l=!0);let o=uc(i,c,()=>a=null);l||=d.length>u||o.includes(`
`),n<e.length-1?o+=`,`:t.options.trailingComma&&(t.options.lineWidth>0&&(l||=d.reduce((e,t)=>e+t.length+2,2)+(o.length+2)>t.options.lineWidth),l&&(o+=`,`)),a&&(o+=vs(o,r,s(a))),d.push(o),u=d.length}let{start:f,end:p}=n;if(d.length===0)return f+p;if(!l){let e=d.reduce((e,t)=>e+t.length+2,2);l=t.options.lineWidth>0&&e>t.options.lineWidth}if(l){let e=f;for(let t of d)e+=t?`
${a}${i}${t}`:`
`;return`${e}
${i}${p}`}return`${f}${o}${d.join(` `)}${o}${p}`}function Ec({indent:e,options:{commentString:t}},n,r,i){if(r&&i&&(r=r.replace(/^\n+/,``)),r){let i=_s(t(r),e);n.push(i.trimStart())}}function el(e,t){let n=O(t)?t.value:t;for(let r of e)if(D(r)&&(r.key===t||r.key===n||O(r.key)&&r.key.value===n))return r}var tl=class extends hs{static get tagName(){return`tag:yaml.org,2002:map`}constructor(e){super(ro,e),this.items=[]}static from(e,t,n){let{keepUndefined:r,replacer:i}=n,a=new this(e),o=(e,o)=>{if(typeof i==`function`)o=i.call(t,e,o);else if(Array.isArray(i)&&!i.includes(e))return;(o!==void 0||r)&&a.items.push(xc(e,o,n))};if(t instanceof Map)for(let[e,n]of t)o(e,n);else if(t&&typeof t==`object`)for(let e of Object.keys(t))o(e,t[e]);return typeof e.sortMapEntries==`function`&&a.items.sort(e.sortMapEntries),a}add(e,t){let n;n=D(e)?e:!e||typeof e!=`object`||!(`key`in e)?new Sc(e,e?.value):new Sc(e.key,e.value);let r=el(this.items,n.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw Error(`Key ${n.key} already set`);O(r.value)&&ls(n.value)?r.value.value=n.value:r.value=n.value}else if(i){let e=this.items.findIndex(e=>i(n,e)<0);e===-1?this.items.push(n):this.items.splice(e,0,n)}else this.items.push(n)}delete(e){let t=el(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){let n=el(this.items,e)?.value;return(!t&&O(n)?n.value:n)??void 0}has(e){return!!el(this.items,e)}set(e,t){this.add(new Sc(e,t),!0)}toJSON(e,t,n){let r=n?new n:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let e of this.items)yc(t,r,e);return r}toString(e,t,n){if(!e)return JSON.stringify(this);for(let e of this.items)if(!D(e))throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),Cc(this,e,{blockItemPrefix:``,flowChars:{start:`{`,end:`}`},itemIndent:e.indent||``,onChompKeep:n,onComment:t})}},nl={collection:`map`,default:!0,nodeClass:tl,tag:`tag:yaml.org,2002:map`,resolve(e,t){return uo(e)||t(`Expected a mapping for this tag`),e},createNode:(e,t,n)=>tl.from(e,t,n)},rl=class extends hs{static get tagName(){return`tag:yaml.org,2002:seq`}constructor(e){super(oo,e),this.items=[]}add(e){this.items.push(e)}delete(e){let t=il(e);return typeof t==`number`&&this.items.splice(t,1).length>0}get(e,t){let n=il(e);if(typeof n!=`number`)return;let r=this.items[n];return!t&&O(r)?r.value:r}has(e){let t=il(e);return typeof t==`number`&&t<this.items.length}set(e,t){let n=il(e);if(typeof n!=`number`)throw Error(`Expected a valid index, not ${e}.`);let r=this.items[n];O(r)&&ls(t)?r.value=t:this.items[n]=t}toJSON(e,t){let n=[];t?.onCreate&&t.onCreate(n);let r=0;for(let e of this.items)n.push(as(e,String(r++),t));return n}toString(e,t,n){return e?Cc(this,e,{blockItemPrefix:`- `,flowChars:{start:`[`,end:`]`},itemIndent:(e.indent||``)+`  `,onChompKeep:n,onComment:t}):JSON.stringify(this)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t)){let e=0;for(let a of t){if(typeof r==`function`){let n=t instanceof Set?a:String(e++);a=r.call(t,n,a)}i.items.push(fs(a,void 0,n))}}return i}};function il(e){let t=O(e)?e.value:e;return t&&typeof t==`string`&&(t=Number(t)),typeof t==`number`&&Number.isInteger(t)&&t>=0?t:null}var al={collection:`seq`,default:!0,nodeClass:rl,tag:`tag:yaml.org,2002:seq`,resolve(e,t){return fo(e)||t(`Expected a sequence for this tag`),e},createNode:(e,t,n)=>rl.from(e,t,n)},ol={identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),oc(e,t,n,r)}},sl={identify:e=>e==null,createNode:()=>new j(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new j(null),stringify:({source:e},t)=>typeof e==`string`&&sl.test.test(e)?e:t.options.nullStr},cl={identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new j(e[0]===`t`||e[0]===`T`),stringify({source:e,value:t},n){return e&&cl.test.test(e)&&t===(e[0]===`t`||e[0]===`T`)?e:t?n.options.trueStr:n.options.falseStr}};function ll({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r==`bigint`)return String(r);let i=typeof r==`number`?r:Number(r);if(!isFinite(i))return isNaN(i)?`.nan`:i<0?`-.inf`:`.inf`;let a=Object.is(r,-0)?`-0`:JSON.stringify(r);if(!e&&t&&(!n||n===`tag:yaml.org,2002:float`)&&/^-?\d/.test(a)&&!a.includes(`e`)){let e=a.indexOf(`.`);e<0&&(e=a.length,a+=`.`);let n=t-(a.length-e-1);for(;n-->0;)a+=`0`}return a}var ul={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:ll},dl={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():ll(e)}},fl={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new j(parseFloat(e)),n=e.indexOf(`.`);return n!==-1&&e[e.length-1]===`0`&&(t.minFractionDigits=e.length-n-1),t},stringify:ll},pl=e=>typeof e==`bigint`||Number.isInteger(e),ml=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function hl(e,t,n){let{value:r}=e;return pl(r)&&r>=0?n+r.toString(t):ll(e)}var gl={identify:e=>pl(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^0o[0-7]+$/,resolve:(e,t,n)=>ml(e,2,8,n),stringify:e=>hl(e,8,`0o`)},_l={identify:pl,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>ml(e,0,10,n),stringify:ll},vl={identify:e=>pl(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>ml(e,2,16,n),stringify:e=>hl(e,16,`0x`)},yl=[nl,al,ol,sl,cl,gl,_l,vl,ul,dl,fl];function bl(e){return typeof e==`bigint`||Number.isInteger(e)}var xl=({value:e})=>JSON.stringify(e),Sl=[{identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify:xl},{identify:e=>e==null,createNode:()=>new j(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^null$/,resolve:()=>null,stringify:xl},{identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^true$|^false$/,resolve:e=>e===`true`,stringify:xl},{identify:bl,default:!0,tag:`tag:yaml.org,2002:int`,test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>bl(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:xl}],Cl=[nl,al].concat(Sl,{default:!0,tag:``,test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}}),wl={identify:e=>e instanceof Uint8Array,default:!1,tag:`tag:yaml.org,2002:binary`,resolve(e,t){if(typeof atob==`function`){let t=atob(e.replace(/[\n\r]/g,``)),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n[e]=t.charCodeAt(e);return n}return t(`This environment does not support reading binary tags; either Buffer or atob is required`),e},stringify({comment:e,type:t,value:n},r,i,a){if(!n)return``;let o=n,s;if(typeof btoa==`function`){let e=``;for(let t=0;t<o.length;++t)e+=String.fromCharCode(o[t]);s=btoa(e)}else throw Error(`This environment does not support writing binary tags; either Buffer or btoa is required`);if((t??=j.BLOCK_LITERAL)!==j.QUOTE_DOUBLE){let e=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),n=Math.ceil(s.length/e),i=Array(n);for(let t=0,r=0;t<n;++t,r+=e)i[t]=s.substr(r,e);s=i.join(t===j.BLOCK_LITERAL?`
`:` `)}return oc({comment:e,type:t,value:s},r,i,a)}};function Tl(e,t){if(fo(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!D(r)){if(uo(r)){r.items.length>1&&t(`Each pair must have its own sequence indicator`);let e=r.items[0]||new Sc(new j(null));if(r.commentBefore&&(e.key.commentBefore=e.key.commentBefore?`${r.commentBefore}
${e.key.commentBefore}`:r.commentBefore),r.comment){let t=e.value??e.key;t.comment=t.comment?`${r.comment}
${t.comment}`:r.comment}r=e}e.items[n]=D(r)?r:new Sc(r)}}else t(`Expected a sequence for this tag`);return e}function El(e,t,n){let{replacer:r}=n,i=new rl(e);i.tag=`tag:yaml.org,2002:pairs`;let a=0;if(t&&Symbol.iterator in Object(t))for(let e of t){typeof r==`function`&&(e=r.call(t,String(a++),e));let o,s;if(Array.isArray(e)){if(e.length===2)o=e[0],s=e[1];else throw TypeError(`Expected [key, value] tuple: ${e}`)}else if(e&&e instanceof Object){let t=Object.keys(e);if(t.length===1)o=t[0],s=e[o];else throw TypeError(`Expected tuple with one key, not ${t.length} keys`)}else o=e;i.items.push(xc(o,s,n))}return i}var eu={collection:`seq`,default:!1,tag:`tag:yaml.org,2002:pairs`,resolve:Tl,createNode:El},tu=class e extends rl{constructor(){super(),this.add=tl.prototype.add.bind(this),this.delete=tl.prototype.delete.bind(this),this.get=tl.prototype.get.bind(this),this.has=tl.prototype.has.bind(this),this.set=tl.prototype.set.bind(this),this.tag=e.tag}toJSON(e,t){if(!t)return super.toJSON(e);let n=new Map;t?.onCreate&&t.onCreate(n);for(let e of this.items){let r,i;if(D(e)?(r=as(e.key,``,t),i=as(e.value,r,t)):r=as(e,``,t),n.has(r))throw Error(`Ordered maps must not include duplicate keys`);n.set(r,i)}return n}static from(e,t,n){let r=El(e,t,n),i=new this;return i.items=r.items,i}};tu.tag=`tag:yaml.org,2002:omap`;var nu={collection:`seq`,identify:e=>e instanceof Map,nodeClass:tu,default:!1,tag:`tag:yaml.org,2002:omap`,resolve(e,t){let n=Tl(e,t),r=[];for(let{key:e}of n.items)O(e)&&(r.includes(e.value)?t(`Ordered maps must not include duplicate keys: ${e.value}`):r.push(e.value));return Object.assign(new tu,n)},createNode:(e,t,n)=>tu.from(e,t,n)};function ru({value:e,source:t},n){return t&&(e?iu:au).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var iu={identify:e=>e===!0,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new j(!0),stringify:ru},au={identify:e=>e===!1,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new j(!1),stringify:ru},ou={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:ll},su={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,``)),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():ll(e)}},cu={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new j(parseFloat(e.replace(/_/g,``))),n=e.indexOf(`.`);if(n!==-1){let r=e.substring(n+1).replace(/_/g,``);r[r.length-1]===`0`&&(t.minFractionDigits=r.length)}return t},stringify:ll},lu=e=>typeof e==`bigint`||Number.isInteger(e);function uu(e,t,n,{intAsBigInt:r}){let i=e[0];if((i===`-`||i===`+`)&&(t+=1),e=e.substring(t).replace(/_/g,``),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`}let t=BigInt(e);return i===`-`?BigInt(-1)*t:t}let a=parseInt(e,n);return i===`-`?-1*a:a}function du(e,t,n){let{value:r}=e;if(lu(r)){let e=r.toString(t);return r<0?`-`+n+e.substr(1):n+e}return ll(e)}var fu={identify:lu,default:!0,tag:`tag:yaml.org,2002:int`,format:`BIN`,test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>uu(e,2,2,n),stringify:e=>du(e,2,`0b`)},pu={identify:lu,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>uu(e,1,8,n),stringify:e=>du(e,8,`0`)},mu={identify:lu,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>uu(e,0,10,n),stringify:ll},hu={identify:lu,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>uu(e,2,16,n),stringify:e=>du(e,16,`0x`)},gu=class e extends tl{constructor(t){super(t),this.tag=e.tag}add(e){let t;t=D(e)?e:e&&typeof e==`object`&&`key`in e&&`value`in e&&e.value===null?new Sc(e.key,null):new Sc(e,null),el(this.items,t.key)||this.items.push(t)}get(e,t){let n=el(this.items,e);return!t&&D(n)?O(n.key)?n.key.value:n.key:n}set(e,t){if(typeof t!=`boolean`)throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let n=el(this.items,e);n&&!t?this.items.splice(this.items.indexOf(n),1):!n&&t&&this.items.push(new Sc(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,n){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,n);throw Error(`Set items must all have null values`)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t))for(let e of t)typeof r==`function`&&(e=r.call(t,e,e)),i.items.push(xc(e,null,n));return i}};gu.tag=`tag:yaml.org,2002:set`;var _u={collection:`map`,identify:e=>e instanceof Set,nodeClass:gu,default:!1,tag:`tag:yaml.org,2002:set`,createNode:(e,t,n)=>gu.from(e,t,n),resolve(e,t){if(uo(e)){if(e.hasAllNullValues(!0))return Object.assign(new gu,e);t(`Set items must all have null values`)}else t(`Expected a mapping for this tag`);return e}};function vu(e,t){let n=e[0],r=n===`-`||n===`+`?e.substring(1):e,i=e=>t?BigInt(e):Number(e),a=r.replace(/_/g,``).split(`:`).reduce((e,t)=>e*i(60)+i(t),i(0));return n===`-`?i(-1)*a:a}function yu(e){let{value:t}=e,n=e=>e;if(typeof t==`bigint`)n=e=>BigInt(e);else if(isNaN(t)||!isFinite(t))return ll(e);let r=``;t<0&&(r=`-`,t*=n(-1));let i=n(60),a=[t%i];return t<60?a.unshift(0):(t=(t-a[0])/i,a.unshift(t%i),t>=60&&(t=(t-a[0])/i,a.unshift(t))),r+a.map(e=>String(e).padStart(2,`0`)).join(`:`).replace(/000000\d*$/,``)}var bu={identify:e=>typeof e==`bigint`||Number.isInteger(e),default:!0,tag:`tag:yaml.org,2002:int`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>vu(e,n),stringify:yu},xu={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>vu(e,!1),stringify:yu},Su={identify:e=>e instanceof Date,default:!0,tag:`tag:yaml.org,2002:timestamp`,test:RegExp(`^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$`),resolve(e){let t=e.match(Su.test);if(!t)throw Error(`!!timestamp expects a date, starting with yyyy-mm-dd`);let[,n,r,i,a,o,s]=t.map(Number),c=t[7]?Number((t[7]+`00`).substr(1,3)):0,l=Date.UTC(n,r-1,i,a||0,o||0,s||0,c),u=t[8];if(u&&u!==`Z`){let e=vu(u,!1);Math.abs(e)<30&&(e*=60),l-=6e4*e}return new Date(l)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,``)??``},Cu=[nl,al,ol,sl,iu,au,fu,pu,mu,hu,ou,su,cu,wl,mc,nu,eu,_u,bu,xu,Su],wu=new Map([[`core`,yl],[`failsafe`,[nl,al,ol]],[`json`,Cl],[`yaml11`,Cu],[`yaml-1.1`,Cu]]),Tu={binary:wl,bool:cl,float:fl,floatExp:dl,floatNaN:ul,floatTime:xu,int:_l,intHex:vl,intOct:gl,intTime:bu,map:nl,merge:mc,null:sl,omap:nu,pairs:eu,seq:al,set:_u,timestamp:Su},Eu={"tag:yaml.org,2002:binary":wl,"tag:yaml.org,2002:merge":mc,"tag:yaml.org,2002:omap":nu,"tag:yaml.org,2002:pairs":eu,"tag:yaml.org,2002:set":_u,"tag:yaml.org,2002:timestamp":Su};function ed(e,t,n){let r=wu.get(t);if(r&&!e)return n&&!r.includes(mc)?r.concat(mc):r.slice();let i=r;if(!i){if(Array.isArray(e))i=[];else{let e=Array.from(wu.keys()).filter(e=>e!==`yaml11`).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`)}}if(Array.isArray(e))for(let t of e)i=i.concat(t);else typeof e==`function`&&(i=e(i.slice()));return n&&(i=i.concat(mc)),i.reduce((e,t)=>{let n=typeof t==`string`?Tu[t]:t;if(!n){let e=JSON.stringify(t),n=Object.keys(Tu).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown custom tag ${e}; use one of ${n}`)}return e.includes(n)||e.push(n),e},[])}var td=(e,t)=>e.key<t.key?-1:+(e.key>t.key),nd=class e{constructor({compat:e,customTags:t,merge:n,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:o}){this.compat=Array.isArray(e)?ed(e,`compat`):e?ed(null,e):null,this.name=typeof i==`string`&&i||`core`,this.knownTags=r?Eu:{},this.tags=ed(t,this.name,n),this.toStringOptions=o??null,Object.defineProperty(this,ro,{value:nl}),Object.defineProperty(this,ao,{value:ol}),Object.defineProperty(this,oo,{value:al}),this.sortMapEntries=typeof a==`function`?a:a===!0?td:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function rd(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let t=e.directives.toString(e);t?(n.push(t),r=!0):e.directives.docStart&&(r=!0)}r&&n.push(`---`);let i=sc(e,t),{commentString:a}=i.options;if(e.commentBefore){n.length!==1&&n.unshift(``);let t=a(e.commentBefore);n.unshift(_s(t,``))}let o=!1,s=null;if(e.contents){if(A(e.contents)){if(e.contents.spaceBefore&&r&&n.push(``),e.contents.commentBefore){let t=a(e.contents.commentBefore);n.push(_s(t,``))}i.forceBlockIndent=!!e.comment,s=e.contents.comment}let t=s?void 0:()=>o=!0,c=uc(e.contents,i,()=>s=null,t);s&&(c+=vs(c,``,a(s))),(c[0]===`|`||c[0]===`>`)&&n[n.length-1]===`---`?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(uc(e.contents,i));if(e.directives?.docEnd){if(e.comment){let t=a(e.comment);t.includes(`
`)?(n.push(`...`),n.push(_s(t,``))):n.push(`... ${t}`)}else n.push(`...`)}else{let t=e.comment;t&&o&&(t=t.replace(/^\n+/,``)),t&&((!o||s)&&n[n.length-1]!==``&&n.push(``),n.push(_s(a(t),``)))}return n.join(`
`)+`
`}var id=class e{constructor(e,t,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,so,{value:no});let r=null;typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:`warn`,prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:`1.2`},n);this.options=i;let{version:a}=i;n?._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new Eo({version:a}),this.setSchema(a,n),this.contents=e===void 0?null:this.createNode(e,r,n)}clone(){let t=Object.create(e.prototype,{[so]:{value:no}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=A(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(e){ad(this.contents)&&this.contents.add(e)}addIn(e,t){ad(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){let n=ts(this);e.anchor=!t||n.has(t)?ns(t||`a`,n):t}return new ss(e.anchor)}createNode(e,t,n){let r;if(typeof t==`function`)e=t.call({"":e},``,e),r=t;else if(Array.isArray(t)){let e=t.filter(e=>typeof e==`number`||e instanceof String||e instanceof Number).map(String);e.length>0&&(t=t.concat(e)),r=t}else n===void 0&&t&&(n=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:o,keepUndefined:s,onTagObj:c,tag:l}=n??{},{onAnchor:u,setAnchors:d,sourceObjects:f}=rs(this,a||`a`),p={aliasDuplicateObjects:i??!0,keepUndefined:s??!1,onAnchor:u,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:f},m=fs(e,l,p);return o&&k(m)&&(m.flow=!0),d(),m}createPair(e,t,n={}){return new Sc(this.createNode(e,null,n),this.createNode(t,null,n))}delete(e){return ad(this.contents)?this.contents.delete(e):!1}deleteIn(e){return ms(e)?this.contents!=null&&(this.contents=null,!0):ad(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return k(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return ms(e)?!t&&O(this.contents)?this.contents.value:this.contents:k(this.contents)?this.contents.getIn(e,t):void 0}has(e){return k(this.contents)?this.contents.has(e):!1}hasIn(e){return ms(e)?this.contents!==void 0:k(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=ps(this.schema,[e],t):ad(this.contents)&&this.contents.set(e,t)}setIn(e,t){ms(e)?this.contents=t:this.contents==null?this.contents=ps(this.schema,Array.from(e),t):ad(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e==`number`&&(e=String(e));let n;switch(e){case`1.1`:this.directives?this.directives.yaml.version=`1.1`:this.directives=new Eo({version:`1.1`}),n={resolveKnownTags:!1,schema:`yaml-1.1`};break;case`1.2`:case`next`:this.directives?this.directives.yaml.version=e:this.directives=new Eo({version:e}),n={resolveKnownTags:!0,schema:`core`};break;case null:this.directives&&delete this.directives,n=null;break;default:{let t=JSON.stringify(e);throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(n)this.schema=new nd(Object.assign(n,t));else throw Error(`With a null YAML version, the { schema: Schema } option is required`)}toJS({json:e,jsonArg:t,mapAsMap:n,maxAliasCount:r,onAnchor:i,reviver:a}={}){let o={anchors:new Map,doc:this,keep:!e,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r==`number`?r:100},s=as(this.contents,t??``,o);if(typeof i==`function`)for(let{count:e,res:t}of o.anchors.values())i(t,e);return typeof a==`function`?is(a,{"":s},``,s):s}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw Error(`Document with errors cannot be stringified`);if(`indent`in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){let t=JSON.stringify(e.indent);throw Error(`"indent" option must be a positive integer, not ${t}`)}return rd(this,e)}};function ad(e){if(k(e))return!0;throw Error(`Expected a YAML collection as document contents`)}var od=class extends Error{constructor(e,t,n,r){super(),this.name=e,this.code=n,this.message=r,this.pos=t}},sd=class extends od{constructor(e,t,n){super(`YAMLParseError`,e,t,n)}},cd=class extends od{constructor(e,t,n){super(`YAMLWarning`,e,t,n)}},ld=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(e=>t.linePos(e));let{line:r,col:i}=n.linePos[0];n.message+=` at line ${r}, column ${i}`;let a=i-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,``);if(a>=60&&o.length>80){let e=Math.min(a-39,o.length-79);o=`…`+o.substring(e),a-=e-1}if(o.length>80&&(o=o.substring(0,79)+`…`),r>1&&/^ *$/.test(o.substring(0,a))){let n=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);n.length>80&&(n=n.substring(0,79)+`…
`),o=n+o}if(/[^ ]/.test(o)){let e=1,t=n.linePos[1];t?.line===r&&t.col>i&&(e=Math.max(1,Math.min(t.col-i,80-a)));let s=` `.repeat(a)+`^`.repeat(e);n.message+=`:

${o}
${s}
`}};function ud(e,{flow:t,indicator:n,next:r,offset:i,onError:a,parentIndent:o,startOnNewline:s}){let c=!1,l=s,u=s,d=``,f=``,p=!1,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null;for(let i of e)switch(m&&=(i.type!==`space`&&i.type!==`newline`&&i.type!==`comma`&&a(i.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),!1),h&&=(l&&i.type!==`comment`&&i.type!==`newline`&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),null),i.type){case`space`:!t&&(n!==`doc-start`||r?.type!==`flow-collection`)&&i.source.includes(`	`)&&(h=i),u=!0;break;case`comment`:{u||a(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let e=i.source.substring(1)||` `;d?d+=f+e:d=e,f=``,l=!1;break}case`newline`:l?d?d+=i.source:b&&n===`seq-item-ind`||(c=!0):f+=i.source,p=l=!0,(g||_)&&(v=i),u=!0;break;case`anchor`:g&&a(i,`MULTIPLE_ANCHORS`,`A node can have at most one anchor`),i.source.endsWith(`:`)&&a(i.offset+i.source.length-1,`BAD_ALIAS`,`Anchor ending in : is ambiguous`,!0),g=i,x??=i.offset,u=l=!1,m=!0;break;case`tag`:_&&a(i,`MULTIPLE_TAGS`,`A node can have at most one tag`),_=i,x??=i.offset,u=l=!1,m=!0;break;case n:(g||_)&&a(i,`BAD_PROP_ORDER`,`Anchors and tags must be after the ${i.source} indicator`),b&&a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.source} in ${t??`collection`}`),b=i,l=n===`seq-item-ind`||n===`explicit-key-ind`,u=!1;break;case`comma`:if(t){y&&a(i,`UNEXPECTED_TOKEN`,`Unexpected , in ${t}`),y=i,u=l=!1;break}default:a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.type} token`),u=l=!1}let S=e[e.length-1],C=S?S.offset+S.source.length:i;return m&&r&&r.type!==`space`&&r.type!==`newline`&&r.type!==`comma`&&(r.type!==`scalar`||r.source!==``)&&a(r.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),h&&(l&&h.indent<=o||r?.type===`block-map`||r?.type===`block-seq`)&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),{comma:y,found:b,spaceBefore:c,comment:d,hasNewline:p,anchor:g,tag:_,newlineAfterProp:v,end:C,start:x??C}}function dd(e){if(!e)return null;switch(e.type){case`alias`:case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type===`newline`)return!0}return!1;case`flow-collection`:for(let t of e.items){for(let e of t.start)if(e.type===`newline`)return!0;if(t.sep){for(let e of t.sep)if(e.type===`newline`)return!0}if(dd(t.key)||dd(t.value))return!0}return!1;default:return!0}}function fd(e,t,n){if(t?.type===`flow-collection`){let r=t.end[0];r.indent===e&&(r.source===`]`||r.source===`}`)&&dd(t)&&n(r,`BAD_INDENT`,`Flow end indicator should be more indented than parent`,!0)}}function pd(e,t,n){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let i=typeof r==`function`?r:(e,t)=>e===t||O(e)&&O(t)&&e.value===t.value;return t.some(e=>i(e.key,n))}var md=`All mapping items must start at the same column`;function hd({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??tl)(n.schema);n.atRoot&&=!1;let s=r.offset,c=null;for(let a of r.items){let{start:l,key:u,sep:d,value:f}=a,p=ud(l,{indicator:`explicit-key-ind`,next:u??d?.[0],offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0}),m=!p.found;if(m){if(u&&(u.type===`block-seq`?i(s,`BLOCK_AS_IMPLICIT_KEY`,`A block sequence may not be used as an implicit map key`):`indent`in u&&u.indent!==r.indent&&i(s,`BAD_INDENT`,md)),!p.anchor&&!p.tag&&!d){c=p.end,p.comment&&(o.comment?o.comment+=`
`+p.comment:o.comment=p.comment);continue}(p.newlineAfterProp||dd(u))&&i(u??l[l.length-1],`MULTILINE_IMPLICIT_KEY`,`Implicit keys need to be on a single line`)}else p.found?.indent!==r.indent&&i(s,`BAD_INDENT`,md);n.atKey=!0;let h=p.end,g=u?e(n,u,p,i):t(n,h,l,null,p,i);n.schema.compat&&fd(r.indent,u,i),n.atKey=!1,pd(n,o.items,g)&&i(h,`DUPLICATE_KEY`,`Map keys must be unique`);let _=ud(d??[],{indicator:`map-value-ind`,next:f,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!u||u.type===`block-scalar`});if(s=_.end,_.found){m&&(f?.type===`block-map`&&!_.hasNewline&&i(s,`BLOCK_AS_IMPLICIT_KEY`,`Nested mappings are not allowed in compact mappings`),n.options.strict&&p.start<_.found.offset-1024&&i(g.range,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit block mapping key`));let c=f?e(n,f,_,i):t(n,s,d,null,_,i);n.schema.compat&&fd(r.indent,f,i),s=c.range[2];let l=new Sc(g,c);n.options.keepSourceTokens&&(l.srcToken=a),o.items.push(l)}else{m&&i(g.range,`MISSING_CHAR`,`Implicit map keys need to be followed by map values`),_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let e=new Sc(g);n.options.keepSourceTokens&&(e.srcToken=a),o.items.push(e)}}return c&&c<s&&i(c,`IMPOSSIBLE`,`Map comment with trailing content`),o.range=[r.offset,s,c??s],o}function gd({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??rl)(n.schema);n.atRoot&&=!1,n.atKey&&=!1;let s=r.offset,c=null;for(let{start:a,value:l}of r.items){let u=ud(a,{indicator:`seq-item-ind`,next:l,offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0});if(!u.found){if(u.anchor||u.tag||l)l?.type===`block-seq`?i(u.end,`BAD_INDENT`,`All sequence items must start at the same column`):i(s,`MISSING_CHAR`,`Sequence item without - indicator`);else{c=u.end,u.comment&&(o.comment=u.comment);continue}}let d=l?e(n,l,u,i):t(n,u.end,a,null,u,i);n.schema.compat&&fd(r.indent,l,i),s=d.range[2],o.items.push(d)}return o.range=[r.offset,s,c??s],o}function _d(e,t,n,r){let i=``;if(e){let a=!1,o=``;for(let s of e){let{source:e,type:c}=s;switch(c){case`space`:a=!0;break;case`comment`:{n&&!a&&r(s,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let t=e.substring(1)||` `;i?i+=o+t:i=t,o=``;break}case`newline`:i&&(o+=e),a=!0;break;default:r(s,`UNEXPECTED_TOKEN`,`Unexpected ${c} at node end`)}t+=e.length}}return{comment:i,offset:t}}var vd=`Block collections are not allowed within flow collections`,yd=e=>e&&(e.type===`block-map`||e.type===`block-seq`);function bd({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=r.start.source===`{`,s=o?`flow map`:`flow sequence`,c=new((a?.nodeClass)??(o?tl:rl))(n.schema);c.flow=!0;let l=n.atRoot;l&&(n.atRoot=!1),n.atKey&&=!1;let u=r.offset+r.start.source.length;for(let a=0;a<r.items.length;++a){let l=r.items[a],{start:d,key:f,sep:p,value:m}=l,h=ud(d,{flow:s,indicator:`explicit-key-ind`,next:f??p?.[0],offset:u,onError:i,parentIndent:r.indent,startOnNewline:!1});if(!h.found){if(!h.anchor&&!h.tag&&!p&&!m){a===0&&h.comma?i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`):a<r.items.length-1&&i(h.start,`UNEXPECTED_TOKEN`,`Unexpected empty item in ${s}`),h.comment&&(c.comment?c.comment+=`
`+h.comment:c.comment=h.comment),u=h.end;continue}!o&&n.options.strict&&dd(f)&&i(f,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`)}if(a===0)h.comma&&i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`);else if(h.comma||i(h.start,`MISSING_CHAR`,`Missing , between ${s} items`),h.comment){let e=``;e:for(let t of d)switch(t.type){case`comma`:case`space`:break;case`comment`:e=t.source.substring(1);break e;default:break e}if(e){let t=c.items[c.items.length-1];D(t)&&(t=t.value??t.key),t.comment?t.comment+=`
`+e:t.comment=e,h.comment=h.comment.substring(e.length+1)}}if(!o&&!p&&!h.found){let r=m?e(n,m,h,i):t(n,h.end,p,null,h,i);c.items.push(r),u=r.range[2],yd(m)&&i(r.range,`BLOCK_IN_FLOW`,vd)}else{n.atKey=!0;let a=h.end,g=f?e(n,f,h,i):t(n,a,d,null,h,i);yd(f)&&i(g.range,`BLOCK_IN_FLOW`,vd),n.atKey=!1;let _=ud(p??[],{flow:s,indicator:`map-value-ind`,next:m,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!1});if(_.found){if(!o&&!h.found&&n.options.strict){if(p)for(let e of p){if(e===_.found)break;if(e.type===`newline`){i(e,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`);break}}h.start<_.found.offset-1024&&i(_.found,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit flow sequence key`)}}else m&&(`source`in m&&m.source?.[0]===`:`?i(m,`MISSING_CHAR`,`Missing space after : in ${s}`):i(_.start,`MISSING_CHAR`,`Missing , or : between ${s} items`));let v=m?e(n,m,_,i):_.found?t(n,_.end,p,null,_,i):null;v?yd(m)&&i(v.range,`BLOCK_IN_FLOW`,vd):_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let y=new Sc(g,v);if(n.options.keepSourceTokens&&(y.srcToken=l),o){let e=c;pd(n,e.items,g)&&i(a,`DUPLICATE_KEY`,`Map keys must be unique`),e.items.push(y)}else{let e=new tl(n.schema);e.flow=!0,e.items.push(y);let t=(v??g).range;e.range=[g.range[0],t[1],t[2]],c.items.push(e)}u=v?v.range[2]:_.end}}let d=o?`}`:`]`,[f,...p]=r.end,m=u;if(f?.source===d)m=f.offset+f.source.length;else{let e=s[0].toUpperCase()+s.substring(1),t=l?`${e} must end with a ${d}`:`${e} in block collection must be sufficiently indented and end with a ${d}`;i(u,l?`MISSING_CHAR`:`BAD_INDENT`,t),f&&f.source.length!==1&&p.unshift(f)}if(p.length>0){let e=_d(p,m,n.options.strict,i);e.comment&&(c.comment?c.comment+=`
`+e.comment:c.comment=e.comment),c.range=[r.offset,m,e.offset]}else c.range=[r.offset,m,m];return c}function xd(e,t,n,r,i,a){let o=n.type===`block-map`?hd(e,t,n,r,a):n.type===`block-seq`?gd(e,t,n,r,a):bd(e,t,n,r,a),s=o.constructor;return i===`!`||i===s.tagName?(o.tag=s.tagName,o):(i&&(o.tag=i),o)}function Sd(e,t,n,r,i){let a=r.tag,o=a?t.directives.tagName(a.source,e=>i(a,`TAG_RESOLVE_FAILED`,e)):null;if(n.type===`block-seq`){let{anchor:e,newlineAfterProp:t}=r,n=e&&a?e.offset>a.offset?e:a:e??a;n&&(!t||t.offset<n.offset)&&i(n,`MISSING_CHAR`,`Missing newline after block sequence props`)}let s=n.type===`block-map`?`map`:n.type===`block-seq`?`seq`:n.start.source===`{`?`map`:`seq`;if(!a||!o||o===`!`||o===tl.tagName&&s===`map`||o===rl.tagName&&s===`seq`)return xd(e,t,n,i,o);let c=t.schema.tags.find(e=>e.tag===o&&e.collection===s);if(!c){let r=t.schema.knownTags[o];if(r?.collection===s)t.schema.tags.push(Object.assign({},r,{default:!1})),c=r;else return r?i(a,`BAD_COLLECTION_TYPE`,`${r.tag} used for ${s} collection, but expects ${r.collection??`scalar`}`,!0):i(a,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${o}`,!0),xd(e,t,n,i,o)}let l=xd(e,t,n,i,o,c),u=c.resolve?.(l,e=>i(a,`TAG_RESOLVE_FAILED`,e),t.options)??l,d=A(u)?u:new j(u);return d.range=l.range,d.tag=o,c?.format&&(d.format=c.format),d}function Cd(e,t,n){let r=t.offset,i=wd(t,e.options.strict,n);if(!i)return{value:``,type:null,comment:``,range:[r,r,r]};let a=i.mode===`>`?j.BLOCK_FOLDED:j.BLOCK_LITERAL,o=t.source?Td(t.source):[],s=o.length;for(let e=o.length-1;e>=0;--e){let t=o[e][1];if(t===``||t===`\r`)s=e;else break}if(s===0){let e=i.chomp===`+`&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):``,n=r+i.length;return t.source&&(n+=t.source.length),{value:e,type:a,comment:i.comment,range:[r,n,n]}}let c=t.indent+i.indent,l=t.offset+i.length,u=0;for(let t=0;t<s;++t){let[r,a]=o[t];if(a===``||a===`\r`)i.indent===0&&r.length>c&&(c=r.length);else{r.length<c&&n(l+r.length,`MISSING_CHAR`,`Block scalars with more-indented leading empty lines must use an explicit indentation indicator`),i.indent===0&&(c=r.length),u=t,c===0&&!e.atRoot&&n(l,`BAD_INDENT`,`Block scalar values in collections must be indented`);break}l+=r.length+a.length+1}for(let e=o.length-1;e>=s;--e)o[e][0].length>c&&(s=e+1);let d=``,f=``,p=!1;for(let e=0;e<u;++e)d+=o[e][0].slice(c)+`
`;for(let e=u;e<s;++e){let[t,r]=o[e];l+=t.length+r.length+1;let s=r[r.length-1]===`\r`;if(s&&(r=r.slice(0,-1)),r&&t.length<c){let e=`Block scalar lines must not be less indented than their ${i.indent?`explicit indentation indicator`:`first line`}`;n(l-r.length-(s?2:1),`BAD_INDENT`,e),t=``}a===j.BLOCK_LITERAL?(d+=f+t.slice(c)+r,f=`
`):t.length>c||r[0]===`	`?(f===` `?f=`
`:!p&&f===`
`&&(f=`

`),d+=f+t.slice(c)+r,f=`
`,p=!0):r===``?f===`
`?d+=`
`:f=`
`:(d+=f+r,f=` `,p=!1)}switch(i.chomp){case`-`:break;case`+`:for(let e=s;e<o.length;++e)d+=`
`+o[e][0].slice(c);d[d.length-1]!==`
`&&(d+=`
`);break;default:d+=`
`}let m=r+i.length+t.source.length;return{value:d,type:a,comment:i.comment,range:[r,m,m]}}function wd({offset:e,props:t},n,r){if(t[0].type!==`block-scalar-header`)return r(t[0],`IMPOSSIBLE`,`Block scalar header not found`),null;let{source:i}=t[0],a=i[0],o=0,s=``,c=-1;for(let t=1;t<i.length;++t){let n=i[t];if(!s&&(n===`-`||n===`+`))s=n;else{let r=Number(n);!o&&r?o=r:c===-1&&(c=e+t)}}c!==-1&&r(c,`UNEXPECTED_TOKEN`,`Block scalar header includes extra characters: ${i}`);let l=!1,u=``,d=i.length;for(let e=1;e<t.length;++e){let i=t[e];switch(i.type){case`space`:l=!0;case`newline`:d+=i.source.length;break;case`comment`:n&&!l&&r(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`),d+=i.source.length,u=i.source.substring(1);break;case`error`:r(i,`UNEXPECTED_TOKEN`,i.message),d+=i.source.length;break;default:{r(i,`UNEXPECTED_TOKEN`,`Unexpected token in block scalar header: ${i.type}`);let e=i.source;e&&typeof e==`string`&&(d+=e.length)}}}return{mode:a,indent:o,chomp:s,comment:u,length:d}}function Td(e){let t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),i=[r?.[1]?[r[1],n.slice(r[1].length)]:[``,n]];for(let e=1;e<t.length;e+=2)i.push([t[e],t[e+1]]);return i}function Ed(e,t,n){let{offset:r,type:i,source:a,end:o}=e,s,c,l=(e,t,i)=>n(r+e,t,i);switch(i){case`scalar`:s=j.PLAIN,c=ef(a,l);break;case`single-quoted-scalar`:s=j.QUOTE_SINGLE,c=tf(a,l);break;case`double-quoted-scalar`:s=j.QUOTE_DOUBLE,c=rf(a,l);break;default:return n(e,`UNEXPECTED_TOKEN`,`Expected a flow scalar value, but found: ${i}`),{value:``,type:null,comment:``,range:[r,r+a.length,r+a.length]}}let u=r+a.length,d=_d(o,u,t,n);return{value:c,type:s,comment:d.comment,range:[r,u,d.offset]}}function ef(e,t){let n=``;switch(e[0]){case`	`:n=`a tab character`;break;case`,`:n=`flow indicator character ,`;break;case`%`:n=`directive indicator character %`;break;case`|`:case`>`:n=`block scalar indicator ${e[0]}`;break;case`@`:case"`":n=`reserved character ${e[0]}`}return n&&t(0,`BAD_SCALAR_START`,`Plain value cannot start with ${n}`),nf(e)}function tf(e,t){return(e[e.length-1]!==`'`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing 'quote`),nf(e.slice(1,-1)).replace(/''/g,`'`)}function nf(e){let t=/(.*?)\r?\n/sy,n=t.exec(e),r,i;if(!n)return e;try{r=RegExp(`(?<![ 	])[ 	]+$`),i=RegExp(`^[ 	]+|(?<![ 	])[ 	]+$`,`g`)}catch{r=/[ \t]+$/,i=/^[ \t]+|[ \t]+$/g}let a=n[1].replace(r,``),o=` `,s=t.lastIndex;for(;n=t.exec(e);){let e=n[1].replace(i,``);e===``?o===`
`?a+=o:o=`
`:(a+=o+e,o=` `),s=t.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=s,n=c.exec(e),a+o+(n?.[1]??``)}function rf(e,t){let n=``;for(let r=1;r<e.length-1;++r){let i=e[r];if(i!==`\r`||e[r+1]!==`
`){if(i===`
`){let{fold:t,offset:i}=af(e,r);n+=t,r=i}else if(i===`\\`){let i=e[++r],a=of[i];if(a)n+=a;else if(i===`
`)for(i=e[r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`\r`&&e[r+1]===`
`)for(i=e[++r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`x`||i===`u`||i===`U`){let a=i===`x`?2:i===`u`?4:8;n+=sf(e,r+1,a,t),r+=a}else{let i=e.substr(r-1,2);t(r-1,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),n+=i}}else if(i===` `||i===`	`){let t=r,a=e[r+1];for(;a===` `||a===`	`;)a=e[++r+1];a!==`
`&&(a!==`\r`||e[r+2]!==`
`)&&(n+=r>t?e.slice(t,r+1):i)}else n+=i}}return(e[e.length-1]!==`"`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing "quote`),n}function af(e,t){let n=``,r=e[t+1];for(;(r===` `||r===`	`||r===`
`||r===`\r`)&&(r!==`\r`||e[t+2]===`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||=` `,{fold:n,offset:t}}var of={0:`\0`,a:`\x07`,b:`\b`,e:`\x1B`,f:`\f`,n:`
`,r:`\r`,t:`	`,v:`\v`,N:``,_:`\xA0`,L:`\u2028`,P:`\u2029`," ":` `,'"':`"`,"/":`/`,"\\":`\\`,"	":`	`};function sf(e,t,n,r){let i=e.substr(t,n),a=i.length===n&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;try{return String.fromCodePoint(a)}catch{let i=e.substr(t-2,n+2);return r(t-2,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),i}}function cf(e,t,n,r){let{value:i,type:a,comment:o,range:s}=t.type===`block-scalar`?Cd(e,t,r):Ed(t,e.options.strict,r),c=n?e.directives.tagName(n.source,e=>r(n,`TAG_RESOLVE_FAILED`,e)):null,l,u;l=e.options.stringKeys&&e.atKey?e.schema[ao]:c?lf(e.schema,i,c,n,r):t.type===`scalar`?uf(e,i,t,r):e.schema[ao];try{let a=l.resolve(i,e=>r(n??t,`TAG_RESOLVE_FAILED`,e),e.options);u=O(a)?a:new j(a)}catch(e){let a=e instanceof Error?e.message:String(e);r(n??t,`TAG_RESOLVE_FAILED`,a),u=new j(i)}return u.range=s,u.source=i,a&&(u.type=a),c&&(u.tag=c),l.format&&(u.format=l.format),o&&(u.comment=o),u}function lf(e,t,n,r,i){if(n===`!`)return e[ao];let a=[];for(let t of e.tags)if(!t.collection&&t.tag===n){if(t.default&&t.test)a.push(t);else return t}for(let e of a)if(e.test?.test(t))return e;let o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(i(r,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${n}`,n!==`tag:yaml.org,2002:str`),e[ao])}function uf({atKey:e,directives:t,schema:n},r,i,a){let o=n.tags.find(t=>(t.default===!0||e&&t.default===`key`)&&t.test?.test(r))||n[ao];if(n.compat){let e=n.compat.find(e=>e.default&&e.test?.test(r))??n[ao];o.tag!==e.tag&&a(i,`TAG_RESOLVE_FAILED`,`Value may be parsed as either ${t.tagString(o.tag)} or ${t.tagString(e.tag)}`,!0)}return o}function df(e,t,n){if(t){n??=t.length;for(let r=n-1;r>=0;--r){let n=t[r];switch(n.type){case`space`:case`comment`:case`newline`:e-=n.source.length;continue}for(n=t[++r];n?.type===`space`;)e+=n.source.length,n=t[++r];break}}return e}var ff={composeNode:pf,composeEmptyNode:mf};function pf(e,t,n,r){let i=e.atKey,{spaceBefore:a,comment:o,anchor:s,tag:c}=n,l,u=!0;switch(t.type){case`alias`:l=hf(e,t,r),(s||c)&&r(t,`ALIAS_PROPS`,`An alias node must not specify any properties`);break;case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`block-scalar`:l=cf(e,t,c,r),s&&(l.anchor=s.source.substring(1));break;case`block-map`:case`block-seq`:case`flow-collection`:try{l=Sd(ff,e,t,n,r),s&&(l.anchor=s.source.substring(1))}catch(e){r(t,`RESOURCE_EXHAUSTION`,e instanceof Error?e.message:String(e))}break;default:r(t,`UNEXPECTED_TOKEN`,t.type===`error`?t.message:`Unsupported token (type: ${t.type})`),u=!1}return l??=mf(e,t.offset,void 0,null,n,r),s&&l.anchor===``&&r(s,`BAD_ALIAS`,`Anchor cannot be an empty string`),i&&e.options.stringKeys&&(!O(l)||typeof l.value!=`string`||l.tag&&l.tag!==`tag:yaml.org,2002:str`)&&r(c??t,`NON_STRING_KEY`,`With stringKeys, all keys must be strings`),a&&(l.spaceBefore=!0),o&&(t.type===`scalar`&&t.source===``?l.comment=o:l.commentBefore=o),e.options.keepSourceTokens&&u&&(l.srcToken=t),l}function mf(e,t,n,r,{spaceBefore:i,comment:a,anchor:o,tag:s,end:c},l){let u=cf(e,{type:`scalar`,offset:df(t,n,r),indent:-1,source:``},s,l);return o&&(u.anchor=o.source.substring(1),u.anchor===``&&l(o,`BAD_ALIAS`,`Anchor cannot be an empty string`)),i&&(u.spaceBefore=!0),a&&(u.comment=a,u.range[2]=c),u}function hf({options:e},{offset:t,source:n,end:r},i){let a=new ss(n.substring(1));a.source===``&&i(t,`BAD_ALIAS`,`Alias cannot be an empty string`),a.source.endsWith(`:`)&&i(t+n.length-1,`BAD_ALIAS`,`Alias ending in : is ambiguous`,!0);let o=t+n.length,s=_d(r,o,e.strict,i);return a.range=[t,o,s.offset],s.comment&&(a.comment=s.comment),a}function gf(e,t,{offset:n,start:r,value:i,end:a},o){let s=new id(void 0,Object.assign({_directives:t},e)),c={atKey:!1,atRoot:!0,directives:s.directives,options:s.options,schema:s.schema},l=ud(r,{indicator:`doc-start`,next:i??a?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});l.found&&(s.directives.docStart=!0,i&&(i.type===`block-map`||i.type===`block-seq`)&&!l.hasNewline&&o(l.end,`MISSING_CHAR`,`Block collection cannot start on same line with directives-end marker`)),s.contents=i?pf(c,i,l,o):mf(c,l.end,r,null,l,o);let u=s.contents.range[2],d=_d(a,u,!1,o);return d.comment&&(s.comment=d.comment),s.range=[n,u,d.offset],s}function _f(e){if(typeof e==`number`)return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n==`string`?n.length:1)]}function vf(e){let t=``,n=!1,r=!1;for(let i=0;i<e.length;++i){let a=e[i];switch(a[0]){case`#`:t+=(t===``?``:r?`

`:`
`)+(a.substring(1)||` `),n=!0,r=!1;break;case`%`:e[i+1]?.[0]!==`#`&&(i+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}var yf=class{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(e,t,n,r)=>{let i=_f(e);r?this.warnings.push(new cd(i,t,n)):this.errors.push(new sd(i,t,n))},this.directives=new Eo({version:e.version||`1.2`}),this.options=e}decorate(e,t){let{comment:n,afterEmptyLine:r}=vf(this.prelude);if(n){let i=e.contents;if(t)e.comment=e.comment?`${e.comment}
${n}`:n;else if(r||e.directives.docStart||!i)e.commentBefore=n;else if(k(i)&&!i.flow&&i.items.length>0){let e=i.items[0];D(e)&&(e=e.key);let t=e.commentBefore;e.commentBefore=t?`${n}
${t}`:n}else{let e=i.commentBefore;i.commentBefore=e?`${n}
${e}`:n}}if(t){for(let t=0;t<this.errors.length;++t)e.errors.push(this.errors[t]);for(let t=0;t<this.warnings.length;++t)e.warnings.push(this.warnings[t])}else e.errors=this.errors,e.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:vf(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,n=-1){for(let t of e)yield*this.next(t);yield*this.end(t,n)}*next(e){switch(e.type){case`directive`:this.directives.add(e.source,(t,n,r)=>{let i=_f(e);i[0]+=t,this.onError(i,`BAD_DIRECTIVE`,n,r)}),this.prelude.push(e.source),this.atDirectives=!0;break;case`document`:{let t=gf(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,`MISSING_CHAR`,`Missing directives-end/doc-start indicator line`),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case`byte-order-mark`:case`space`:break;case`comment`:case`newline`:this.prelude.push(e.source);break;case`error`:{let t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,n=new sd(_f(e),`UNEXPECTED_TOKEN`,t);this.atDirectives||!this.doc?this.errors.push(n):this.doc.errors.push(n);break}case`doc-end`:{if(!this.doc){this.errors.push(new sd(_f(e),`UNEXPECTED_TOKEN`,`Unexpected doc-end without preceding document`));break}this.doc.directives.docEnd=!0;let t=_d(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let e=this.doc.comment;this.doc.comment=e?`${e}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new sd(_f(e),`UNEXPECTED_TOKEN`,`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){let e=new id(void 0,Object.assign({_directives:this.directives},this.options));this.atDirectives&&this.onError(t,`MISSING_CHAR`,`Missing directives-end indicator line`),e.range=[0,t,t],this.decorate(e,!1),yield e}}};function bf(e,t=!0,n){if(e){let r=(e,t,r)=>{let i=typeof e==`number`?e:Array.isArray(e)?e[0]:e.offset;if(n)n(i,t,r);else throw new sd([i,i+1],t,r)};switch(e.type){case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return Ed(e,t,r);case`block-scalar`:return Cd({options:{strict:t}},e,r)}}return null}function xf(e,t){let{implicitKey:n=!1,indent:r,inFlow:i=!1,offset:a=-1,type:o=`PLAIN`}=t,s=oc({type:o,value:e},{implicitKey:n,indent:r>0?` `.repeat(r):``,inFlow:i,options:{blockQuote:!0,lineWidth:-1}}),c=t.end??[{type:`newline`,offset:-1,indent:r,source:`
`}];switch(s[0]){case`|`:case`>`:{let e=s.indexOf(`
`),t=s.substring(0,e),n=s.substring(e+1)+`
`,i=[{type:`block-scalar-header`,offset:a,indent:r,source:t}];return wf(i,c)||i.push({type:`newline`,offset:-1,indent:r,source:`
`}),{type:`block-scalar`,offset:a,indent:r,props:i,source:n}}case`"`:return{type:`double-quoted-scalar`,offset:a,indent:r,source:s,end:c};case`'`:return{type:`single-quoted-scalar`,offset:a,indent:r,source:s,end:c};default:return{type:`scalar`,offset:a,indent:r,source:s,end:c}}}function Sf(e,t,n={}){let{afterKey:r=!1,implicitKey:i=!1,inFlow:a=!1,type:o}=n,s=`indent`in e?e.indent:null;if(r&&typeof s==`number`&&(s+=2),!o)switch(e.type){case`single-quoted-scalar`:o=`QUOTE_SINGLE`;break;case`double-quoted-scalar`:o=`QUOTE_DOUBLE`;break;case`block-scalar`:{let t=e.props[0];if(t.type!==`block-scalar-header`)throw Error(`Invalid block scalar header`);o=t.source[0]===`>`?`BLOCK_FOLDED`:`BLOCK_LITERAL`;break}default:o=`PLAIN`}let c=oc({type:o,value:t},{implicitKey:i||s===null,indent:s!==null&&s>0?` `.repeat(s):``,inFlow:a,options:{blockQuote:!0,lineWidth:-1}});switch(c[0]){case`|`:case`>`:Cf(e,c);break;case`"`:Tf(e,c,`double-quoted-scalar`);break;case`'`:Tf(e,c,`single-quoted-scalar`);break;default:Tf(e,c,`scalar`)}}function Cf(e,t){let n=t.indexOf(`
`),r=t.substring(0,n),i=t.substring(n+1)+`
`;if(e.type===`block-scalar`){let t=e.props[0];if(t.type!==`block-scalar-header`)throw Error(`Invalid block scalar header`);t.source=r,e.source=i}else{let{offset:t}=e,n=`indent`in e?e.indent:-1,a=[{type:`block-scalar-header`,offset:t,indent:n,source:r}];wf(a,`end`in e?e.end:void 0)||a.push({type:`newline`,offset:-1,indent:n,source:`
`});for(let t of Object.keys(e))t!==`type`&&t!==`offset`&&delete e[t];Object.assign(e,{type:`block-scalar`,indent:n,props:a,source:i})}}function wf(e,t){if(t)for(let n of t)switch(n.type){case`space`:case`comment`:e.push(n);break;case`newline`:return e.push(n),!0}return!1}function Tf(e,t,n){switch(e.type){case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:e.type=n,e.source=t;break;case`block-scalar`:{let r=e.props.slice(1),i=t.length;e.props[0].type===`block-scalar-header`&&(i-=e.props[0].source.length);for(let e of r)e.offset+=i;delete e.props,Object.assign(e,{type:n,source:t,end:r});break}case`block-map`:case`block-seq`:{let r={type:`newline`,offset:e.offset+t.length,indent:e.indent,source:`
`};delete e.items,Object.assign(e,{type:n,source:t,end:[r]});break}default:{let r=`indent`in e?e.indent:-1,i=`end`in e&&Array.isArray(e.end)?e.end.filter(e=>e.type===`space`||e.type===`comment`||e.type===`newline`):[];for(let t of Object.keys(e))t!==`type`&&t!==`offset`&&delete e[t];Object.assign(e,{type:n,indent:r,source:t,end:i})}}}var Ef=e=>`type`in e?ep(e):tp(e);function ep(e){switch(e.type){case`block-scalar`:{let t=``;for(let n of e.props)t+=ep(n);return t+e.source}case`block-map`:case`block-seq`:{let t=``;for(let n of e.items)t+=tp(n);return t}case`flow-collection`:{let t=e.start.source;for(let n of e.items)t+=tp(n);for(let n of e.end)t+=n.source;return t}case`document`:{let t=tp(e);if(e.end)for(let n of e.end)t+=n.source;return t}default:{let t=e.source;if(`end`in e&&e.end)for(let n of e.end)t+=n.source;return t}}}function tp({start:e,key:t,sep:n,value:r}){let i=``;for(let t of e)i+=t.source;if(t&&(i+=ep(t)),n)for(let e of n)i+=e.source;return r&&(i+=ep(r)),i}var np=Symbol(`break visit`),rp=Symbol(`skip children`),ip=Symbol(`remove item`);function ap(e,t){`type`in e&&e.type===`document`&&(e={start:e.start,value:e.value}),op(Object.freeze([]),e,t)}ap.BREAK=np,ap.SKIP=rp,ap.REMOVE=ip,ap.itemAtPath=(e,t)=>{let n=e;for(let[e,r]of t){let t=n?.[e];if(t&&`items`in t)n=t.items[r];else return}return n},ap.parentCollection=(e,t)=>{let n=ap.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],i=n?.[r];if(i&&`items`in i)return i;throw Error(`Parent collection not found`)};function op(e,t,n){let r=n(t,e);if(typeof r==`symbol`)return r;for(let i of[`key`,`value`]){let a=t[i];if(a&&`items`in a){for(let t=0;t<a.items.length;++t){let r=op(Object.freeze(e.concat([[i,t]])),a.items[t],n);if(typeof r==`number`)t=r-1;else if(r===np)return np;else r===ip&&(a.items.splice(t,1),--t)}typeof r==`function`&&i===`key`&&(r=r(t,e))}}return typeof r==`function`?r(t,e):r}var sp=t({BOM:()=>`﻿`,DOCUMENT:()=>``,FLOW_END:()=>``,SCALAR:()=>``,createScalarToken:()=>xf,isCollection:()=>cp,isScalar:()=>lp,prettyToken:()=>up,resolveAsScalar:()=>bf,setScalarValue:()=>Sf,stringify:()=>Ef,tokenType:()=>dp,visit:()=>ap}),cp=e=>!!e&&`items`in e,lp=e=>!!e&&(e.type===`scalar`||e.type===`single-quoted-scalar`||e.type===`double-quoted-scalar`||e.type===`block-scalar`);function up(e){switch(e){case`﻿`:return`<BOM>`;case``:return`<DOC>`;case``:return`<FLOW_END>`;case``:return`<SCALAR>`;default:return JSON.stringify(e)}}function dp(e){switch(e){case`﻿`:return`byte-order-mark`;case``:return`doc-mode`;case``:return`flow-error-end`;case``:return`scalar`;case`---`:return`doc-start`;case`...`:return`doc-end`;case``:case`
`:case`\r
`:return`newline`;case`-`:return`seq-item-ind`;case`?`:return`explicit-key-ind`;case`:`:return`map-value-ind`;case`{`:return`flow-map-start`;case`}`:return`flow-map-end`;case`[`:return`flow-seq-start`;case`]`:return`flow-seq-end`;case`,`:return`comma`}switch(e[0]){case` `:case`	`:return`space`;case`#`:return`comment`;case`%`:return`directive-line`;case`*`:return`alias`;case`&`:return`anchor`;case`!`:return`tag`;case`'`:return`single-quoted-scalar`;case`"`:return`double-quoted-scalar`;case`|`:case`>`:return`block-scalar-header`}return null}function fp(e){switch(e){case void 0:case` `:case`
`:case`\r`:case`	`:return!0;default:return!1}}var pp=new Set(`0123456789ABCDEFabcdef`),mp=new Set(`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()`),hp=new Set(`,[]{}`),gp=new Set(` ,[]{}
\r	`),_p=e=>!e||gp.has(e),vp=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer=``,this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!=`string`)throw TypeError(`source is not a string`);this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let n=this.next??`stream`;for(;n&&(t||this.hasChars(1));)n=yield*this.parseNext(n)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===` `||t===`	`;)t=this.buffer[++e];return!t||t===`#`||t===`
`||t===`\r`&&this.buffer[e+1]===`
`}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let n=0;for(;t===` `;)t=this.buffer[++n+e];if(t===`\r`){let t=this.buffer[n+e+1];if(t===`
`||!t&&!this.atEnd)return e+n+1}return t===`
`||n>=this.indentNext||!t&&!this.atEnd?e+n:-1}if(t===`-`||t===`.`){let t=this.buffer.substr(e,3);if((t===`---`||t===`...`)&&fp(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!=`number`||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]===`\r`&&--e,this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case`stream`:return yield*this.parseStream();case`line-start`:return yield*this.parseLineStart();case`block-start`:return yield*this.parseBlockStart();case`doc`:return yield*this.parseDocument();case`flow`:return yield*this.parseFlowCollection();case`quoted-scalar`:return yield*this.parseQuotedScalar();case`block-scalar`:return yield*this.parseBlockScalar();case`plain-scalar`:return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext(`stream`);if(e[0]===`﻿`&&(yield*this.pushCount(1),e=e.substring(1)),e[0]===`%`){let t=e.length,n=e.indexOf(`#`);for(;n!==-1;){let r=e[n-1];if(r===` `||r===`	`){t=n-1;break}n=e.indexOf(`#`,n+1)}for(;;){let n=e[t-1];if(n===` `||n===`	`)--t;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-r),this.pushNewline(),`stream`}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),`stream`}return yield``,yield*this.parseLineStart()}*parseLineStart(){let e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext(`line-start`);if(e===`-`||e===`.`){if(!this.atEnd&&!this.hasChars(4))return this.setNext(`line-start`);let e=this.peek(3);if((e===`---`||e===`...`)&&fp(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,e===`---`?`doc`:`stream`}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!fp(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext(`block-start`);if((e===`-`||e===`?`||e===`:`)&&fp(t)){let e=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=e,`block-start`}return`doc`}*parseDocument(){yield*this.pushSpaces(!0);let e=this.getLine();if(e===null)return this.setNext(`doc`);let t=yield*this.pushIndicators();switch(e[t]){case`#`:yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),`doc`;case`*`:return yield*this.pushUntil(_p),`doc`;case`"`:case`'`:return yield*this.parseQuotedScalar();case`|`:case`>`:return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,n=-1;do(e=yield*this.pushNewline())>0?(t=yield*this.pushSpaces(!1),this.indentValue=n=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);let r=this.getLine();if(r===null)return this.setNext(`flow`);if((n!==-1&&n<this.indentNext&&r[0]!==`#`||n===0&&(r.startsWith(`---`)||r.startsWith(`...`))&&fp(r[3]))&&(n!==this.indentNext-1||this.flowLevel!==1||r[0]!==`]`&&r[0]!==`}`))return this.flowLevel=0,yield``,yield*this.parseLineStart();let i=0;for(;r[i]===`,`;)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return`flow`;case`#`:return yield*this.pushCount(r.length-i),`flow`;case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),this.flowKey=!0,--this.flowLevel,this.flowLevel?`flow`:`doc`;case`*`:return yield*this.pushUntil(_p),`flow`;case`"`:case`'`:return this.flowKey=!0,yield*this.parseQuotedScalar();case`:`:{let e=this.charAt(1);if(this.flowKey||fp(e)||e===`,`)return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),`flow`}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let e=this.charAt(0),t=this.buffer.indexOf(e,this.pos+1);if(e===`'`)for(;t!==-1&&this.buffer[t+1]===`'`;)t=this.buffer.indexOf(`'`,t+2);else for(;t!==-1;){let e=0;for(;this.buffer[t-1-e]===`\\`;)e+=1;if(e%2==0)break;t=this.buffer.indexOf(`"`,t+1)}let n=this.buffer.substring(0,t),r=n.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let e=this.continueScalar(r+1);if(e===-1)break;r=n.indexOf(`
`,e)}r!==-1&&(t=r-(n[r-1]===`\r`?2:1))}if(t===-1){if(!this.atEnd)return this.setNext(`quoted-scalar`);t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?`flow`:`doc`}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){let t=this.buffer[++e];if(t===`+`)this.blockScalarKeep=!0;else if(t>`0`&&t<=`9`)this.blockScalarIndent=Number(t)-1;else if(t!==`-`)break}return yield*this.pushUntil(e=>fp(e)||e===`#`)}*parseBlockScalar(){let e=this.pos-1,t=0,n;e:for(let r=this.pos;n=this.buffer[r];++r)switch(n){case` `:t+=1;break;case`
`:e=r,t=0;break;case`\r`:{let e=this.buffer[r+1];if(!e&&!this.atEnd)return this.setNext(`block-scalar`);if(e===`
`)break}default:break e}if(!n&&!this.atEnd)return this.setNext(`block-scalar`);if(t>=this.indentNext){this.indentNext=this.blockScalarIndent===-1?t:this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let t=this.continueScalar(e+1);if(t===-1)break;e=this.buffer.indexOf(`
`,t)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext(`block-scalar`);e=this.buffer.length}}let r=e+1;for(n=this.buffer[r];n===` `;)n=this.buffer[++r];if(n===`	`){for(;n===`	`||n===` `||n===`\r`||n===`
`;)n=this.buffer[++r];e=r-1}else if(!this.blockScalarKeep)do{let n=e-1,r=this.buffer[n];r===`\r`&&(r=this.buffer[--n]);let i=n;for(;r===` `;)r=this.buffer[--n];if(r===`
`&&n>=this.pos&&n+1+t>i)e=n;else break}while(1);return yield``,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let e=this.flowLevel>0,t=this.pos-1,n=this.pos-1,r;for(;r=this.buffer[++n];)if(r===`:`){let r=this.buffer[n+1];if(fp(r)||e&&hp.has(r))break;t=n}else if(fp(r)){let i=this.buffer[n+1];if(r===`\r`&&(i===`
`?(n+=1,r=`
`,i=this.buffer[n+1]):t=n),i===`#`||e&&hp.has(i))break;if(r===`
`){let e=this.continueScalar(n+1);if(e===-1)break;n=Math.max(n,e-2)}}else{if(e&&hp.has(r))break;t=n}return!r&&!this.atEnd?this.setNext(`plain-scalar`):(yield``,yield*this.pushToIndex(t+1,!0),e?`flow`:`doc`)}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){let n=this.buffer.slice(this.pos,e);return n?(yield n,this.pos+=n.length,n.length):(t&&(yield``),0)}*pushIndicators(){let e=0;for(;;){switch(this.charAt(0)){case`!`:e+=yield*this.pushTag(),e+=yield*this.pushSpaces(!0);continue;case`&`:e+=yield*this.pushUntil(_p),e+=yield*this.pushSpaces(!0);continue;case`-`:case`?`:case`:`:{let t=this.flowLevel>0,n=this.charAt(1);if(fp(n)||t&&hp.has(n)){t?this.flowKey&&=!1:this.indentNext=this.indentValue+1,e+=yield*this.pushCount(1),e+=yield*this.pushSpaces(!0);continue}}}break}return e}*pushTag(){if(this.charAt(1)===`<`){let e=this.pos+2,t=this.buffer[e];for(;!fp(t)&&t!==`>`;)t=this.buffer[++e];return yield*this.pushToIndex(t===`>`?e+1:e,!1)}{let e=this.pos+1,t=this.buffer[e];for(;t;)if(mp.has(t))t=this.buffer[++e];else if(t===`%`&&pp.has(this.buffer[e+1])&&pp.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){let e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e===`\r`&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,n;do n=this.buffer[++t];while(n===` `||e&&n===`	`);let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(e){let t=this.pos,n=this.buffer[t];for(;!e(n);)n=this.buffer[++t];return yield*this.pushToIndex(t,!1)}},yp=class{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,n=this.lineStarts.length;for(;t<n;){let r=t+n>>1;this.lineStarts[r]<e?t=r+1:n=r}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};let r=this.lineStarts[t-1];return{line:t,col:e-r+1}}}};function bp(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function xp(e){for(let t=0;t<e.length;++t)switch(e[t].type){case`space`:case`comment`:case`newline`:break;default:return t}return-1}function Sp(e){switch(e?.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`flow-collection`:return!0;default:return!1}}function Cp(e){switch(e.type){case`document`:return e.start;case`block-map`:{let t=e.items[e.items.length-1];return t.sep??t.start}case`block-seq`:return e.items[e.items.length-1].start;default:return[]}}function wp(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case`doc-start`:case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:case`newline`:break e}for(;e[++t]?.type===`space`;);return e.splice(t,e.length)}function Tp(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Ep(e){if(e.start.type===`flow-seq-start`)for(let t of e.items)t.sep&&!t.value&&!bp(t.start,`explicit-key-ind`)&&!bp(t.sep,`map-value-ind`)&&(t.key&&(t.value=t.key),delete t.key,Sp(t.value)?t.value.end?Tp(t.value.end,t.sep):t.value.end=t.sep:Tp(t.start,t.sep),delete t.sep)}var em=class{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source=``,this.type=``,this.lexer=new vp,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let n of this.lexer.lex(e,t))yield*this.next(n);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}let t=dp(e);if(!t){let t=`Not a YAML token: ${e}`;yield*this.pop({type:`error`,offset:this.offset,message:t,source:e}),this.offset+=e.length}else if(t===`scalar`)this.atNewLine=!1,this.atScalar=!0,this.type=`scalar`;else{switch(this.type=t,yield*this.step(),t){case`newline`:this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case`space`:this.atNewLine&&e[0]===` `&&(this.indent+=e.length);break;case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:this.atNewLine&&(this.indent+=e.length);break;case`doc-mode`:case`flow-error-end`:return;default:this.atNewLine=!1}this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let e=this.peek(1);if(this.type===`doc-end`&&e?.type!==`doc-end`){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:`doc-end`,offset:this.offset,source:this.source})}else{if(!e)return yield*this.stream();switch(e.type){case`document`:return yield*this.document(e);case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return yield*this.scalar(e);case`block-scalar`:return yield*this.blockScalar(e);case`block-map`:return yield*this.blockMap(e);case`block-seq`:return yield*this.blockSequence(e);case`flow-collection`:return yield*this.flowCollection(e);case`doc-end`:return yield*this.documentEnd(e)}yield*this.pop()}}peek(e){return this.stack[this.stack.length-e]}*pop(e){let t=e??this.stack.pop();if(!t)yield{type:`error`,offset:this.offset,source:``,message:`Tried to pop an empty stack`};else if(this.stack.length===0)yield t;else{let e=this.peek(1);switch(t.type===`block-scalar`?t.indent=`indent`in e?e.indent:0:t.type===`flow-collection`&&e.type===`document`&&(t.indent=0),t.type===`flow-collection`&&Ep(t),e.type){case`document`:e.value=t;break;case`block-scalar`:e.props.push(t);break;case`block-map`:{let n=e.items[e.items.length-1];if(n.value){e.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}if(n.sep)n.value=t;else{Object.assign(n,{key:t,sep:[]}),this.onKeyLine=!n.explicitKey;return}break}case`block-seq`:{let n=e.items[e.items.length-1];n.value?e.items.push({start:[],value:t}):n.value=t;break}case`flow-collection`:{let n=e.items[e.items.length-1];!n||n.value?e.items.push({start:[],key:t,sep:[]}):n.sep?n.value=t:Object.assign(n,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((e.type===`document`||e.type===`block-map`||e.type===`block-seq`)&&(t.type===`block-map`||t.type===`block-seq`)){let n=t.items[t.items.length-1];n&&!n.sep&&!n.value&&n.start.length>0&&xp(n.start)===-1&&(t.indent===0||n.start.every(e=>e.type!==`comment`||e.indent<t.indent))&&(e.type===`document`?e.end=n.start:e.items.push({start:n.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case`directive-line`:yield{type:`directive`,offset:this.offset,source:this.source};return;case`byte-order-mark`:case`space`:case`comment`:case`newline`:yield this.sourceToken;return;case`doc-mode`:case`doc-start`:{let e={type:`document`,offset:this.offset,start:[]};this.type===`doc-start`&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case`doc-start`:xp(e.start)===-1?e.start.push(this.sourceToken):(yield*this.pop(),yield*this.step());return;case`anchor`:case`tag`:case`space`:case`comment`:case`newline`:e.start.push(this.sourceToken);return}let t=this.startBlockValue(e);t?this.stack.push(t):yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type===`map-value-ind`){let t=wp(Cp(this.peek(2))),n;e.end?(n=e.end,n.push(this.sourceToken),delete e.end):n=[this.sourceToken];let r={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:t,key:e,sep:n}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=r}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case`space`:case`comment`:case`newline`:e.props.push(this.sourceToken);return;case`scalar`:if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(this.onKeyLine=!1,t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Tp(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){let n=!this.onKeyLine&&this.indent===e.indent,r=n&&(t.sep||t.explicitKey)&&this.type!==`seq-item-ind`,i=[];if(r&&t.sep&&!t.value){let n=[];for(let r=0;r<t.sep.length;++r){let i=t.sep[r];switch(i.type){case`newline`:n.push(r);break;case`space`:break;case`comment`:i.indent>e.indent&&(n.length=0);break;default:n.length=0}}n.length>=2&&(i=t.sep.splice(n[1]))}switch(this.type){case`anchor`:case`tag`:r||t.value?(i.push(this.sourceToken),e.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`explicit-key-ind`:!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),e.items.push({start:i,explicitKey:!0})):this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case`map-value-ind`:if(t.explicitKey){if(!t.sep){if(bp(t.start,`newline`))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let e=wp(t.start);this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:null,sep:[this.sourceToken]}]})}}else if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(bp(t.sep,`map-value-ind`))this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Sp(t.key)&&!bp(t.sep,`newline`)){let e=wp(t.start),n=t.key,r=t.sep;r.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:n,sep:r}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken)}else t.sep?t.value||r?e.items.push({start:i,key:null,sep:[this.sourceToken]}):bp(t.sep,`map-value-ind`)?this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);r||t.value?(e.items.push({start:i,key:n,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(n):(Object.assign(t,{key:n,sep:[]}),this.onKeyLine=!0);return}default:{let r=this.startBlockValue(e);if(r){if(r.type===`block-seq`){if(!t.explicitKey&&t.sep&&!bp(t.sep,`newline`)){yield*this.pop({type:`error`,offset:this.offset,message:`Unexpected block-seq-ind on same line with key`,source:this.source});return}}else n&&e.items.push({start:i});this.stack.push(r);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Tp(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case`anchor`:case`tag`:if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case`seq-item-ind`:if(this.indent!==e.indent)break;t.value||bp(t.start,`seq-item-ind`)?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){let t=this.startBlockValue(e);if(t){this.stack.push(t);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){let t=e.items[e.items.length-1];if(this.type===`flow-error-end`){let e;do yield*this.pop(),e=this.peek(1);while(e?.type===`flow-collection`)}else if(e.end.length===0){switch(this.type){case`comma`:case`explicit-key-ind`:!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case`map-value-ind`:!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case`space`:case`comment`:case`newline`:case`anchor`:case`tag`:!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:n,sep:[]}):t.sep?this.stack.push(n):Object.assign(t,{key:n,sep:[]});return}case`flow-map-end`:case`flow-seq-end`:e.end.push(this.sourceToken);return}let n=this.startBlockValue(e);n?this.stack.push(n):(yield*this.pop(),yield*this.step())}else{let t=this.peek(2);if(t.type===`block-map`&&(this.type===`map-value-ind`&&t.indent===e.indent||this.type===`newline`&&!t.items[t.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type===`map-value-ind`&&t.type!==`flow-collection`){let n=wp(Cp(t));Ep(e);let r=e.end.splice(1,e.end.length);r.push(this.sourceToken);let i={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:n,key:e,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return this.flowScalar(this.type);case`block-scalar-header`:return{type:`block-scalar`,offset:this.offset,indent:this.indent,props:[this.sourceToken],source:``};case`flow-map-start`:case`flow-seq-start`:return{type:`flow-collection`,offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case`seq-item-ind`:return{type:`block-seq`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case`explicit-key-ind`:{this.onKeyLine=!0;let t=wp(Cp(e));return t.push(this.sourceToken),{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,explicitKey:!0}]}}case`map-value-ind`:{this.onKeyLine=!0;let t=wp(Cp(e));return{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!==`comment`||this.indent<=t?!1:e.every(e=>e.type===`newline`||e.type===`space`)}*documentEnd(e){this.type!==`doc-mode`&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case`comma`:case`doc-start`:case`doc-end`:case`flow-seq-end`:case`flow-map-end`:case`map-value-ind`:yield*this.pop(),yield*this.step();break;case`newline`:this.onKeyLine=!1;default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop())}}};function tm(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new yp||null,prettyErrors:t}}function nm(e,t={}){let{lineCounter:n,prettyErrors:r}=tm(t),i=new em(n?.addNewLine),a=new yf(t),o=Array.from(a.compose(i.parse(e)));if(r&&n)for(let t of o)t.errors.forEach(ld(e,n)),t.warnings.forEach(ld(e,n));return o.length>0?o:Object.assign([],{empty:!0},a.streamInfo())}function rm(e,t={}){let{lineCounter:n,prettyErrors:r}=tm(t),i=new em(n?.addNewLine),a=new yf(t),o=null;for(let t of a.compose(i.parse(e),!0,e.length))if(!o)o=t;else if(o.options.logLevel!==`silent`){o.errors.push(new sd(t.range.slice(0,2),`MULTIPLE_DOCS`,`Source contains multiple documents; please use YAML.parseAllDocuments()`));break}return r&&n&&(o.errors.forEach(ld(e,n)),o.warnings.forEach(ld(e,n))),o}function im(e,t,n){let r;typeof t==`function`?r=t:n===void 0&&t&&typeof t==`object`&&(n=t);let i=rm(e,n);if(!i)return null;if(i.warnings.forEach(e=>fc(i.options.logLevel,e)),i.errors.length>0){if(i.options.logLevel!==`silent`)throw i.errors[0];i.errors=[]}return i.toJS(Object.assign({reviver:r},n))}function am(e,t,n){let r=null;if(typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t),typeof n==`string`&&(n=n.length),typeof n==`number`){let e=Math.round(n);n=e<1?void 0:e>8?{indent:8}:{indent:e}}if(e===void 0){let{keepUndefined:e}=n??t??{};if(!e)return}return lo(e)&&!r?e.toString(n):new id(e,r,n).toString(n)}var om=t({Alias:()=>ss,CST:()=>sp,Composer:()=>yf,Document:()=>id,Lexer:()=>vp,LineCounter:()=>yp,Pair:()=>Sc,Parser:()=>em,Scalar:()=>j,Schema:()=>nd,YAMLError:()=>od,YAMLMap:()=>tl,YAMLParseError:()=>sd,YAMLSeq:()=>rl,YAMLWarning:()=>cd,isAlias:()=>co,isCollection:()=>k,isDocument:()=>lo,isMap:()=>uo,isNode:()=>A,isPair:()=>D,isScalar:()=>O,isSeq:()=>fo,parse:()=>im,parseAllDocuments:()=>nm,parseDocument:()=>rm,stringify:()=>am,visit:()=>_o,visitAsync:()=>yo});function sm(e){let t=Object.values(e).filter(e=>typeof e==`number`);return Object.entries(e).filter(([e,n])=>t.indexOf(+e)===-1).map(([e,t])=>t)}function cm(e,t=`|`){return e.map(e=>rh(e)).join(t)}function lm(e,t){return typeof t==`bigint`?t.toString():t}var um=class{constructor(e){this._getter=e,this._value=void 0}get value(){let e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}};function dm(e){return new um(e)}function fm(e){let t=+!!e.startsWith(`^`),n=e.endsWith(`$`)?e.length-1:e.length;return e.slice(t,n)}function pm(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}function mm(e){let t=Object.getOwnPropertyDescriptor(e,`shape`);return t?.get?t.get.raw:t?.value}function hm(e){return mm(e._zod.def)??e._zod.def.shape}function gm(e,t,n){Object.defineProperty(e,t,{get(){let e=n();return pm(this,t,e),e},enumerable:!0,configurable:!0})}function _m(e,t,n){t in e?pm(e,t,n):e[t]=n}function vm(e,t,n,r){let i=hm(t);for(let a of n){let n=Object.getOwnPropertyDescriptor(i,a);n.enumerable&&(n.get?gm(e,a,()=>{let e=t._zod.def.shape[a];return r?r(e,a):e}):_m(e,a,r?r(n.value,a):n.value))}}function ym(e,t){for(let n of Reflect.ownKeys(t)){let r=Object.getOwnPropertyDescriptor(t,n);r.enumerable&&(r.get?gm(e,n,()=>t[n]):_m(e,n,r.value))}}function bm(...e){let t={};for(let n of e){let e=Object.getOwnPropertyDescriptors(n);Object.assign(t,e)}return Object.defineProperties({},t)}function xm(e){return JSON.stringify(e)}var Sm=`captureStackTrace`in Error?Error.captureStackTrace:(...e)=>{};function Cm(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var wm=dm(()=>{if(hg.jitless||typeof navigator<`u`&&navigator?.userAgent?.includes(`Cloudflare`))return!1;try{return Function(``),!0}catch{return!1}});function Tm(e){if(Cm(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!=`function`)return!0;let n=t.prototype;return Cm(n)!==!1&&Object.prototype.hasOwnProperty.call(n,`isPrototypeOf`)!==!1}function Em(e){return Tm(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}var eh=new Set([`string`,`number`,`symbol`]);function th(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function nh(e,t,n){let r=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(r._zod.parent=e),r}function M(e){let t=e;if(!t)return{};if(typeof t==`string`)return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error==`string`?{...t,error:()=>t.error}:t}function rh(e){return typeof e==`bigint`?e.toString()+`n`:typeof e==`string`?`"${e}"`:`${e}`}var ih={safeint:[-(2**53-1),2**53-1],int32:[-0x80000000,0x7fffffff],uint32:[0,0xffffffff],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},ah={int64:[BigInt(`-9223372036854775808`),BigInt(`9223372036854775807`)],uint64:[BigInt(0),BigInt(`18446744073709551615`)]};function oh(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.pick() cannot be used on object schemas containing refinements`);let i={};return vm(i,e,sh(e,t)),nh(e,bm(n,{shape:i,checks:[]}))}function sh(e,t){let n=hm(e),r=[];for(let e of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(n,e)?.enumerable)throw Error(`Unrecognized key: "${String(e)}"`);t[e]&&r.push(e)}return r}function ch(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.omit() cannot be used on object schemas containing refinements`);let i=new Set(sh(e,t)),a={};return vm(a,e,Reflect.ownKeys(hm(e)).filter(e=>!i.has(e))),nh(e,bm(n,{shape:a,checks:[]}))}function lh(e,t){if(!Tm(t))throw Error(`Invalid input to extend: expected a plain object`);let n=e._zod.def.checks;if(n&&n.length>0){let n=hm(e);for(let e of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(n,e)!==void 0)throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return nh(e,bm(e._zod.def,{shape:uh(e,t)}))}function uh(e,t){let n={};return vm(n,e,Reflect.ownKeys(hm(e))),ym(n,t),n}function dh(e,t){if(!t?._zod?.def)throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw Error(`.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`);let n={};return vm(n,e,Reflect.ownKeys(hm(e))),vm(n,t,Reflect.ownKeys(hm(t))),nh(e,bm(e._zod.def,{shape:n,get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]}))}function fh(e,t,n,r=`partial`){let i=t._zod.def.checks;if(i&&i.length>0)throw Error(`.${r}() cannot be used on object schemas containing refinements`);let a=n?new Set(sh(t,n)):void 0,o={};return vm(o,t,Reflect.ownKeys(hm(t)),e&&((t,n)=>a&&!a.has(n)?t:new e({type:`optional`,innerType:t}))),nh(t,bm(t._zod.def,{shape:o,checks:[]}))}function ph(e,t,n){let r=n?new Set(sh(t,n)):void 0,i={};return vm(i,t,Reflect.ownKeys(hm(t)),(t,n)=>r&&!r.has(n)?t:new e({type:`nonoptional`,innerType:t})),nh(t,bm(t._zod.def,{shape:i}))}function mh(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)return!0;return!1}function hh(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===!1)return!0;return!1}function gh(e,t){return t.map(t=>{var n;return(n=t).path??(n.path=[]),t.path.unshift(e),t})}function _h(e){return typeof e==`string`?e:e?.message}function vh(e){let t=[];for(let n of e??[]){let e=n._zod.def;if(!/_(length|size)$|_equals$/.test(e.check))break;let r=e.maximum??e.length??e.size;r>=0&&t.push([r,n])}return t}function yh(e,t,n){var r;for(let i=t;i<e.length;i++)(r=e[i]).schema??(r.schema=n)}function bh(e,t,n){var r;let i=e.inst?._zod?.traits;i?.has(`$ZodType`)&&(i.has(`$ZodCheck`)?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);let a=e.schema===e.inst?void 0:e.schema?._zod.def?.error,o=e.message?e.message:_h(e.inst?._zod.def?.error?.(e))??_h(a?.(e))??_h(t?.error?.(e))??_h(n.customError?.(e))??_h(n.localeError?.(e))??`Invalid input`,s={};for(let t of Object.keys(e))t!==`inst`&&t!==`schema`&&t!==`continue`&&t!==`input`&&t!==`__proto__`&&(s[t]=e[t]);return s.path??=[],s.message=o,t?.reportInput&&(s.input=e.input),s}var xh=/[\uD800-\uDBFF]/;function Sh(e){let t=e.length;if(!xh.test(e))return t;let n=t;for(let r=0;r<t-1;r++)(e.charCodeAt(r)&64512)==55296&&(e.charCodeAt(r+1)&64512)==56320&&(n--,r++);return n}function Ch(e){return Array.isArray(e)?`array`:typeof e==`string`?`string`:`unknown`}function wh(e){let t=typeof e;switch(t){case`number`:return Number.isNaN(e)?`nan`:`number`;case`object`:{if(e===null)return`null`;if(Array.isArray(e))return`array`;let t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&`constructor`in t&&t.constructor)return t.constructor.name}}return t}function Th(...e){let[t,n,r]=e;return typeof t==`string`?{message:t,code:`custom`,input:n,inst:r}:{...t}}function Eh(e,t){for(let n in t){let r=Object.getOwnPropertyDescriptor(t,n);r.get?Object.defineProperty(e,n,{...r,enumerable:!1}):rg(e,n,r.value)}}function eg(e,t,n,r=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:r,value:n}),n}function tg(e,t,n){return eg(e,t,n,!1)}function ng(e,t){for(let n in e){let r=e[n];Object.defineProperty(t,n,{configurable:!0,enumerable:!0,get(){return eg(this,n,r(this))},set(e){eg(this,n,e)}})}return t}function rg(e,t,n){Object.defineProperty(e,t,{configurable:!0,get(){return this==null?n:eg(this,t,n.bind(this))},set(e){eg(this,t,e)}})}var ig,ag=!1,og={configurable:!0,get(){ag=!0}};function N(e,t,n){let r=Object.getPrototypeOf(e._zod);t in r&&ig!==e._zod?ig=void 0:(ig=e._zod,Object.defineProperty(r,t,{configurable:!0,get(){Object.defineProperty(this,t,og);let e=ag;ag=!1;try{let r=n(this);return ag?delete this[t]:Object.defineProperty(this,t,{configurable:!0,writable:!0,value:r}),ag||=e,r}catch(n){throw delete this[t],ag||=e,n}},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}}))}function sg(e,t,n,r){let i=function(e,t){let n=Object.getPrototypeOf(e);return t in n?void 0:n}(e,t);i&&Object.defineProperty(i,t,{configurable:!0,get(){let e={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,t,e),e.value=n(this),Object.defineProperty(this,t,e),e.value},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:r,value:e})}})}var cg=`~constantCatch`,lg,ug={value:void 0,enumerable:!1},dg=`captureStackTrace`in Error?Error:null;function fg(e){let t=dg;if(t){let n=t.stackTraceLimit;if(typeof n==`number`){try{t.stackTraceLimit=0}catch{return dg=null,new e}try{return new e}finally{t.stackTraceLimit=n}}}return new e}function P(e,t,n,r){function i(e){this.def=e,this.constr=u,this.traits=new Set}i.prototype={};let a=n,o=a&&new WeakSet;function s(n,r){if(!n._zod){ug.value=new i(r);try{Object.defineProperty(n,"_zod",ug)}finally{ug.value=void 0}}else if(n._zod.traits.has(e))return;if(n._zod.traits.add(e),t(n,r),o){let e=Object.getPrototypeOf(n),t=n._zod.constr.prototype,r=e;for(;r&&r!==t;)r=Object.getPrototypeOf(r);let i=r??e;o.has(i)||(o.add(i),Eh(i,a))}let s=u.prototype;for(let e in s)Object.prototype.hasOwnProperty.call(s,e)&&(e in n||(n[e]=s[e].bind(n)))}let c=r?.Parent??Object;class l extends c{}Object.defineProperty(l,"name",{value:e});function u(e){let t=r?.Parent?fg(l):this;s(t,e);let n=t._zod.deferred;if(n){for(let e of n)e();t._zod.deferred=void 0}let i=globalThis.__zod_globalConfig?.postProcessor;return i&&i(t),t}return Object.defineProperty(u,"init",{value:s}),Object.defineProperty(u,Symbol.hasInstance,{value:t=>r?.Parent&&t instanceof r.Parent?!0:t?._zod?.traits?.has(e)}),Object.defineProperty(u,"name",{value:e}),u}var pg=class extends Error{constructor(){super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`)}},mg=class extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name=`ZodEncodeError`}};(lg=globalThis).__zod_globalConfig??(lg.__zod_globalConfig={});var hg=globalThis.__zod_globalConfig;function gg(e){return e&&Object.assign(hg,e),hg}var _g={get:function(){let e=this._zod;return e.message??=JSON.stringify(e.def,lm,2),e.message},set:function(e){this._zod.message=e},enumerable:!0,configurable:!0},vg={value:void 0,enumerable:!1},yg=new WeakSet([Object.prototype,Error.prototype]),bg=P(`$ZodError`,(e,t)=>{e.name=`$ZodError`,vg.value=t,Object.defineProperty(e,"issues",vg),vg.value=void 0,Object.defineProperty(e,"message",_g);let n=Object.getPrototypeOf(e);yg.has(n)||(yg.add(n),Object.defineProperty(n,"toString",{configurable:!0,enumerable:!1,get(){let e=()=>this.message;return Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0})}}))});function xg(e,t,n){return Object.prototype.hasOwnProperty.call(e,t)||(t===`__proto__`?Object.defineProperty(e,t,{value:n(),writable:!0,enumerable:!0,configurable:!0}):e[t]=n()),e[t]}function Sg(e,t=e=>e.message){let n={},r=[];for(let i of e.issues)i.path.length>0?xg(n,i.path[0],()=>[]).push(t(i)):r.push(t(i));return{formErrors:r,fieldErrors:n}}function Cg(e,t=e=>e.message){let n={_errors:[]},r=(e,i=[])=>{for(let a of e.issues)if(a.code===`invalid_union`&&a.errors.length)a.errors.map(e=>r({issues:e},[...i,...a.path]));else if(a.code===`invalid_key`)r({issues:a.issues},[...i,...a.path]);else if(a.code===`invalid_element`)r({issues:a.issues},[...i,...a.path]);else{let e=[...i,...a.path];if(e.length===0)n._errors.push(t(a));else{let r=n,i=0;for(;i<e.length;){let n=e[i],o=i===e.length-1;if(n===`_errors`){o&&r._errors.push(t(a)),i++;continue}Object.prototype.hasOwnProperty.call(r,n)||Object.defineProperty(r,n,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});let s=r[n];o&&s._errors.push(t(a)),r=s,i++}}}};return r(e),n}function wg(e,t){return{callee:t?.callee??e,Err:t?.Err}}var Tg=e=>{let t=(n,r,i,a)=>{let o=i?{...i,async:!1}:{async:!1},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise)throw new pg;if(s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>bh(e,o,gg())));throw Sm(n,a?.callee??t),n}return s.value};return t},Eg=e=>{let t=async(n,r,i,a)=>{let o=i?{...i,async:!0}:{async:!0},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise&&(s=await s),s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>bh(e,o,gg())));throw Sm(n,a?.callee??t),n}return s.value};return t},e_=e=>(t,n,r)=>{let i=r?{...r,async:!1}:{async:!1},a=t._zod.run({value:n,issues:[]},i);if(a instanceof Promise)throw new pg;return a.issues.length?t_(e,a.issues,i):{success:!0,data:a.value}};function t_(e,t,n){let r;return{success:!1,get error(){return r||(r=new e(t.map(e=>bh(e,n,gg()))),n=t=void 0),r},set error(e){r=e,n=t=void 0}}}var n_=e=>async(t,n,r)=>{let i=r?{...r,async:!0}:{async:!0},a=t._zod.run({value:n,issues:[]},i);return a instanceof Promise&&(a=await a),a.issues.length?t_(e,a.issues,i):{success:!0,data:a.value}},r_=Symbol.for(`zod.compile.invalid`),i_=Symbol.for(`zod.compile.fallback`),a_=((e,t,n)=>{let r=e._zod.bag.validator;if(r!==void 0){if(r(t)!==r_)return!0;if(r.definite===!0&&n===void 0)return!1}return o_(e,t,n)});function o_(e,t,n){let r=n?{...n,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},i=e._zod.bag.fallbackRun,a;if(i?(r[i_]=!0,a=i({value:t,issues:[]},r)):a=e._zod.run({value:t,issues:[]},r),a instanceof Promise)throw new pg;return a.issues.length===0}var s_=async(e,t,n)=>{let r=n?{...n,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0},i=e._zod.run({value:t,issues:[]},r);return i instanceof Promise&&(i=await i),i.issues.length===0},c_=e=>{let t=Tg(e),n=(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return t(e,r,o,wg(n,a))};return n},l_=e=>{let t=Tg(e),n=(e,r,i,a)=>t(e,r,i,wg(n,a));return n},u_=e=>{let t=Eg(e),n=async(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return await t(e,r,o,wg(n,a))};return n},d_=e=>{let t=Eg(e),n=async(e,r,i,a)=>await t(e,r,i,wg(n,a));return n},f_=e=>(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return e_(e)(t,n,i)},p_=e=>(t,n,r)=>e_(e)(t,n,r),m_=e=>async(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return n_(e)(t,n,i)},h_=e=>async(t,n,r)=>n_(e)(t,n,r),g_=/^[cC][0-9a-z]{6,}$/,__=/^[0-9a-z]+$/,v_=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,y_=/^[0-9a-vA-V]{20}$/,b_=/^[A-Za-z0-9]{27}$/,x_=/^[a-zA-Z0-9_-]{21}$/,S_=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,C_=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,w_=e=>e?RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,T_=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,E_=`^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`,e1=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,t1=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,n1=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,r1=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,i1=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,a1=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,o1=/^https?$/,s1=/^\+[1-9]\d{6,14}$/,c1=`(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`,l1=function(e){return RegExp(`^${e}$`)}(c1);function u1(e){let t=`(?:[01]\\d|2[0-3]):[0-5]\\d`;return typeof e.precision==`number`?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${t}:[0-5]\\d(?:\\.\\d+)?`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}function d1(e){let t=[`Z`];e.offset&&t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);let n=`${u1({precision:e.precision,seconds:!0})}(?:${t.join(`|`)})`,r=e.local?`${n}|${u1({precision:e.precision})}`:n;return RegExp(`^${c1}T(?:${r})$`)}var f1=/^[\s\S]{0,}$/,p1=/^-?\d+$/,m1=/^-?\d+(?:\.\d+)?$/,h1=/^(?:true|false)$/i,g1=/^[^A-Z]*$/,_1=/^[^a-z]*$/,F=P(`$ZodCheck`,(e,t)=>{var n;e._zod??={},e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),v1=e=>{let t=e.value;return t!=null&&t.length!==void 0},y1={number:`number`,bigint:`bigint`,object:`date`},b1=P(`$ZodCheckLessThan`,(e,t)=>{F.init(e,t);let n=y1[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value<=t.value:r.value<t.value)||r.issues.push({origin:y1[typeof r.value]??n,code:`too_big`,maximum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),x1=P(`$ZodCheckGreaterThan`,(e,t)=>{F.init(e,t);let n=y1[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value>=t.value:r.value>t.value)||r.issues.push({origin:y1[typeof r.value]??n,code:`too_small`,minimum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),S1=P(`$ZodCheckMultipleOf`,(e,t)=>{F.init(e,t),e._zod.check=n=>{if(typeof n.value!=typeof t.value)throw Error(`Cannot mix number and bigint in multiple_of check.`);(typeof n.value==`bigint`?t.value!==BigInt(0)&&n.value%t.value===BigInt(0):function(e,t){let n=e/t,r=Math.round(n),i=4*2**-52*Math.max(Math.abs(n),1);return Math.abs(n-r)<i?0:n-r}(n.value,t.value)===0)||n.issues.push({origin:typeof n.value,code:`not_multiple_of`,divisor:t.value,input:n.value,inst:e,continue:!t.abort})}}),C1=P(`$ZodCheckNumberFormat`,(e,t)=>{F.init(e,t),t.format=t.format||`float64`;let n=t.format?.includes(`int`),r=n?`int`:`number`,[i,a]=ih[t.format];e._zod.check=o=>{let s=o.value;if(n){if(!Number.isInteger(s)){o.issues.push({expected:r,format:t.format,code:`invalid_type`,continue:!1,input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?o.issues.push({input:s,code:`too_big`,maximum:2**53-1,note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort}):o.issues.push({input:s,code:`too_small`,minimum:-(2**53-1),note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort});return}}s<i&&o.issues.push({origin:`number`,input:s,code:`too_small`,minimum:i,inclusive:!0,inst:e,continue:!t.abort}),s>a&&o.issues.push({origin:`number`,input:s,code:`too_big`,maximum:a,inclusive:!0,inst:e,continue:!t.abort})}}),w1=P(`$ZodCheckMaxLength`,(e,t)=>{var n;F.init(e,t),(n=e._zod.def).when??(n.when=v1),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>t.maximum?Sh(r):i)<=t.maximum)return;let a=Ch(r);n.issues.push({origin:a,code:`too_big`,maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),T1=P(`$ZodCheckMinLength`,(e,t)=>{var n;F.init(e,t),(n=e._zod.def).when??(n.when=v1),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>=t.minimum&&i<t.minimum*2?Sh(r):i)>=t.minimum)return;let a=Ch(r);n.issues.push({origin:a,code:`too_small`,minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),E1=P(`$ZodCheckLengthEquals`,(e,t)=>{var n;F.init(e,t),(n=e._zod.def).when??(n.when=v1),e._zod.check=n=>{let r=n.value,i=r.length,a=typeof r==`string`&&i>=t.length&&i<=t.length*2?Sh(r):i;if(a===t.length)return;let o=Ch(r),s=a>t.length;n.issues.push({origin:o,...s?{code:`too_big`,maximum:t.length}:{code:`too_small`,minimum:t.length},inclusive:!0,exact:!0,input:n.value,inst:e,continue:!t.abort})}}),e0=P(`$ZodCheckStringFormat`,(e,t)=>{var n,r;F.init(e,t),t.pattern?(n=e._zod).check??(n.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:t.format,input:n.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})}):(r=e._zod).check??(r.check=()=>{})}),t0=P(`$ZodCheckRegex`,(e,t)=>{e0.init(e,t),e._zod.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:`regex`,input:n.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),n0=P(`$ZodCheckLowerCase`,(e,t)=>{t.pattern??=g1,e0.init(e,t)}),r0=P(`$ZodCheckUpperCase`,(e,t)=>{t.pattern??=_1,e0.init(e,t)}),i0=P(`$ZodCheckIncludes`,(e,t)=>{F.init(e,t);let n=th(t.includes);t.pattern=new RegExp(typeof t.position==`number`?`^.{${t.position},}${n}`:n),e._zod.check=n=>{n.value.includes(t.includes,t.position)||n.issues.push({origin:`string`,code:`invalid_format`,format:`includes`,includes:t.includes,input:n.value,inst:e,continue:!t.abort})}}),a0=P(`$ZodCheckStartsWith`,(e,t)=>{F.init(e,t);let n=RegExp(`^${th(t.prefix)}.*`);t.pattern??=n,e._zod.check=n=>{n.value.startsWith(t.prefix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`starts_with`,prefix:t.prefix,input:n.value,inst:e,continue:!t.abort})}}),o0=P(`$ZodCheckEndsWith`,(e,t)=>{F.init(e,t);let n=RegExp(`.*${th(t.suffix)}$`);t.pattern??=n,e._zod.check=n=>{n.value.endsWith(t.suffix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`ends_with`,suffix:t.suffix,input:n.value,inst:e,continue:!t.abort})}}),s0=P(`$ZodCheckOverwrite`,(e,t)=>{F.init(e,t),e._zod.check=e=>{e.value=t.tx(e.value)}}),c0=class{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{--this.indent}}write(e){if(typeof e==`function`){e(this,{execution:`sync`}),e(this,{execution:`async`});return}let t=e.split(`
`).filter(e=>e),n=Math.min(...t.map(e=>e.length-e.trimStart().length)),r=t.map(e=>e.slice(n)).map(e=>` `.repeat(this.indent*2)+e);for(let e of r)this.content.push(e)}compile(){let e=Function,t=this?.content??[``];return new e(...Object.keys(this.closed),`return function (${this.args.join(`, `)}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}},l0={major:4,minor:6,patch:7},I=P(`$ZodType`,(e,t)=>{var n;e??={},e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=l0;let r=e._zod.def.checks,i=e._zod.traits.has(`$ZodCheck`)?[e,...r??[]]:r?.length?[...r]:[];for(let t of i)for(let n of t._zod.onattach)n(e);if(i.length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let t=(t,n,r)=>{if(t.memo)return t;let i=mh(t),a;for(let o of n){if(o._zod.def.when){if(hh(t)||!o._zod.def.when(t))continue}else if(i)continue;let n=t.issues.length,s=o._zod.check(t);if(s instanceof Promise&&r?.async===!1)throw new pg;if(a||s instanceof Promise)a=(a??Promise.resolve()).then(async()=>{await s,t.issues.length!==n&&(yh(t.issues,n,e),i||=mh(t,n))});else{if(t.issues.length===n)continue;yh(t.issues,n,e),i||=mh(t,n)}}return a?a.then(()=>t):t},n=(n,r,a)=>{if(mh(n))return n.aborted=!0,n;let o=t(r,i,a);if(o instanceof Promise){if(a.async===!1)throw new pg;return o.then(t=>e._zod.parse(t,a))}return e._zod.parse(o,a)};e._zod.run=(r,a)=>{if(a.skipChecks)return e._zod.parse(r,a);if(a.direction===`backward`){let t=e._zod.parse({value:r.value,issues:[]},{...a,skipChecks:!0});return t instanceof Promise?t.then(e=>n(e,r,a)):n(t,r,a)}let o=e._zod.parse(r,a);if(o instanceof Promise){if(a.async===!1)throw new pg;return o.then(e=>t(e,i,a))}return t(o,i,a)}}},{get"~standard"(){return tg(this,`~standard`,f0(this))},set"~standard"(e){eg(this,`~standard`,e)}}),u0=(e,t)=>e.issues.length?{issues:e.issues.map(e=>bh(e,t,gg()))}:{value:e.value};async function d0(e,t){let n={async:!0};return u0(await e._zod.run({value:t,issues:[]},n),n)}function f0(e){return{validate:t=>{let n={async:!1};try{let r=e._zod.run({value:t,issues:[]},n);if(!(r instanceof Promise))return u0(r,n)}catch{}return d0(e,t)},vendor:`zod`,version:1}}var p0=P(`$ZodString`,(e,t)=>{I.init(e,t),e._zod.pattern=t.pattern??f1,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value==`string`||n.issues.push({expected:`string`,code:`invalid_type`,input:n.value,inst:e}),n}}),L=P(`$ZodStringFormat`,(e,t)=>{e0.init(e,t),p0.init(e,t)}),m0=P(`$ZodGUID`,(e,t)=>{t.pattern??=C_,L.init(e,t)}),h0=P(`$ZodUUID`,(e,t)=>{if(t.version){let e={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(e===void 0)throw Error(`Invalid UUID version: "${t.version}"`);t.pattern??=w_(e)}else t.pattern??=w_();L.init(e,t)}),g0=P(`$ZodEmail`,(e,t)=>{t.pattern??=T_,L.init(e,t)});function _0(e){try{return typeof URL<`u`&&typeof URL.canParse==`function`?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function v0(e,t){return!(`normalize`in t)&&!(`hostname`in t)&&!(`protocol`in t)?_0(e)||2:y0(e,t)}function y0(e,t){if(!t.normalize&&t.protocol?.source===o1.source&&!/^https?:\/\//i.test(e))return 1;try{if(typeof URL<`u`){let t=URL;if(typeof t.parse==`function`)return t.parse(e)??2}return new URL(e)}catch{return 2}}var b0=/[\t\n\r]/g;function x0(e){return e.replace(b0,``)}function S0(e,t){return t.lastIndex=0,t.test(e.hostname)}function C0(e,t){return t.lastIndex=0,t.test(e.protocol.endsWith(`:`)?e.protocol.slice(0,-1):e.protocol)}var w0=P(`$ZodURL`,(e,t)=>{L.init(e,t),e._zod.check=n=>{try{let r=n.value.trim(),i=v0(r,t);if(i===1){n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid URL format`,input:n.value,inst:e,continue:!t.abort});return}if(i===2){n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort});return}if(i===!0){n.value=x0(r);return}t.hostname&&!S0(i,t.hostname)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid hostname`,pattern:t.hostname.source,input:n.value,inst:e,continue:!t.abort}),t.protocol&&!C0(i,t.protocol)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid protocol`,pattern:t.protocol.source,input:n.value,inst:e,continue:!t.abort}),n.value=t.normalize?i.href:x0(r)}catch{n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort})}}}),T0=P(`$ZodEmoji`,(e,t)=>{t.pattern??=new RegExp(E_,`u`),L.init(e,t)}),E0=P(`$ZodNanoID`,(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw Error(`Invalid nanoid length: ${t.length}`);t.pattern??=t.length===void 0?x_:function(e){return RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}(t.length),L.init(e,t)}),ev=P(`$ZodCUID`,(e,t)=>{t.pattern??=g_,L.init(e,t)}),tv=P(`$ZodCUID2`,(e,t)=>{t.pattern??=__,L.init(e,t)}),nv=P(`$ZodULID`,(e,t)=>{t.pattern??=v_,L.init(e,t)}),rv=P(`$ZodXID`,(e,t)=>{t.pattern??=y_,L.init(e,t)}),iv=P(`$ZodKSUID`,(e,t)=>{t.pattern??=b_,L.init(e,t)}),av=P(`$ZodISODateTime`,(e,t)=>{t.pattern??=d1(t),L.init(e,t)}),ov=P(`$ZodISODate`,(e,t)=>{t.pattern??=l1,L.init(e,t)}),sv=P(`$ZodISOTime`,(e,t)=>{t.pattern??=function(e){return RegExp(`^${u1(e)}$`)}(t),L.init(e,t)}),cv=P(`$ZodISODuration`,(e,t)=>{t.pattern??=S_,L.init(e,t)}),lv=P(`$ZodIPv4`,(e,t)=>{t.pattern??=e1,L.init(e,t)}),uv=/^[0-9a-fA-F:.]+$/;function dv(e){return uv.test(e)?_0(`http://[${e}]`):!1}var fv=P(`$ZodIPv6`,(e,t)=>{t.pattern??=t1,L.init(e,t),e._zod.check=n=>{dv(n.value)||n.issues.push({code:`invalid_format`,format:`ipv6`,input:n.value,inst:e,continue:!t.abort})}}),pv=P(`$ZodCIDRv4`,(e,t)=>{t.pattern??=n1,L.init(e,t)});function mv(e){let t=e.split(`/`);if(t.length!==2)return!1;let[n,r]=t;if(!r)return!1;let i=Number(r);return`${i}`!==r||i<0||i>128?!1:dv(n)}var hv=P(`$ZodCIDRv6`,(e,t)=>{t.pattern??=r1,L.init(e,t),e._zod.check=n=>{mv(n.value)||n.issues.push({code:`invalid_format`,format:`cidrv6`,input:n.value,inst:e,continue:!t.abort})}});function gv(e){if(e===``)return!0;if(/\s/.test(e)||e.length%4!=0)return!1;try{return atob(e),!0}catch{return!1}}var _v=/^[0-9a-zA-Z+/]*={0,2}$/,vv=P(`$ZodBase64`,(e,t)=>{t.pattern??=_v,L.init(e,t),e._zod.check=n=>{gv(n.value)||n.issues.push({code:`invalid_format`,format:`base64`,input:n.value,inst:e,continue:!t.abort})}}),yv=/^[A-Za-z0-9_-]*$/;function bv(e){if(!yv.test(e))return!1;let t=e.replace(/[-_]/g,e=>e===`-`?`+`:`/`);return gv(t.padEnd(Math.ceil(t.length/4)*4,`=`))}var xv=P(`$ZodBase64URL`,(e,t)=>{t.pattern??=yv,L.init(e,t),e._zod.check=n=>{bv(n.value)||n.issues.push({code:`invalid_format`,format:`base64url`,input:n.value,inst:e,continue:!t.abort})}}),Sv=P(`$ZodE164`,(e,t)=>{t.pattern??=s1,L.init(e,t)});function Cv(e,t=null){try{let n=e.split(`.`);if(n.length!==3)return!1;let[r]=n;if(!r)return!1;let i=JSON.parse(atob(r));return!(`typ`in i&&i?.typ!==`JWT`||!i.alg||t&&(!(`alg`in i)||i.alg!==t))}catch{return!1}}var wv=P(`$ZodJWT`,(e,t)=>{L.init(e,t),e._zod.check=n=>{Cv(n.value,t.alg)||n.issues.push({code:`invalid_format`,format:`jwt`,input:n.value,inst:e,continue:!t.abort})}}),Tv=P(`$ZodNumber`,(e,t)=>{I.init(e,t),e._zod.pattern=m1,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=Number(n.value)}catch{}let i=n.value;if(typeof i==`number`&&!Number.isNaN(i)&&Number.isFinite(i))return n;let a=typeof i==`number`?Number.isNaN(i)?`NaN`:Number.isFinite(i)?void 0:String(i):void 0;return n.issues.push({expected:`number`,code:`invalid_type`,input:i,inst:e,...a?{received:a}:{}}),n}}),Ev=P(`$ZodNumberFormat`,(e,t)=>{C1.init(e,t),Tv.init(e,t)}),ey=P(`$ZodBoolean`,(e,t)=>{I.init(e,t),e._zod.pattern=h1,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=!!n.value}catch{}let i=n.value;return typeof i==`boolean`||n.issues.push({expected:`boolean`,code:`invalid_type`,input:i,inst:e}),n}}),ty=P(`$ZodUnknown`,(e,t)=>{I.init(e,t),e._zod.parse=e=>e}),ny=P(`$ZodNever`,(e,t)=>{I.init(e,t),e._zod.parse=(t,n)=>(t.issues.push({expected:`never`,code:`invalid_type`,input:t.value,inst:e}),t)});function ry(e,t){let n=vh(e._zod.def.checks);if(!n.length)return;let r=Math.min(...n.map(e=>e[0])),i=e._zod.parse;e._zod.parse=(n,a)=>{let o=t(n.value);if(o>r&&!a?.skipChecks&&a?.direction!==`backward`){for(let[t,r]of vh(e._zod.def.checks))if(o>t&&r._zod.def.when(n)){let t=n.issues.length;return r._zod.check(n),n.issues[t].continue=!1,yh(n.issues,t,e),n}}return i(n,a)}}var iy=e=>Array.isArray(e)?e.length:-1;function ay(e,t,n){e.issues.length&&t.issues.push(...gh(n,e.issues)),t.value[n]=e.value}var oy=P(`$ZodArray`,(e,t)=>{I.init(e,t);let n=hg.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{let a=r.value;if(!Array.isArray(a))return r.issues.push({expected:`array`,code:`invalid_type`,input:a,inst:e}),r;r.value=n?n.alloc(e,r,Array(a.length),i):Array(a.length);let o=[],s=i?.abortEarly;for(let e=0;e<a.length;e++){let n=a[e],c=t.element._zod.run({value:n,issues:[]},i);if(c instanceof Promise)o.push(c.then(t=>ay(t,r,e)));else if(ay(c,r,e),s&&c.issues.length!==0&&mh(c))break}return o.length?Promise.all(o).then(()=>r):r},ry(e,iy)});function sy(e,t,n,r,i,a){let o=n in r,s=a===`optional`;if(o||!s||i!==`optional`){if(e.issues.length){if(i!==void 0&&s&&!o)return;t.issues.push(...gh(n,e.issues))}!o&&i===void 0?e.issues.length||t.issues.push({code:`invalid_type`,expected:`nonoptional`,input:void 0,path:[n]}):e.value===void 0?(o||i===`defaulted`&&!s)&&(t.value[n]=void 0):t.value[n]=e.value}}var cy=[];function ly(e){let t=Object.keys(e.shape),n=Object.getOwnPropertySymbols(e.shape),r=n.length?n:cy,i=r.length?[...t,...r]:t;for(let t of i)if(!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);let a=function(e){return Object.keys(e).filter(t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout===`optional`)}(e.shape);return{...e,allKeys:i,symbolKeys:r,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(a)}}function uy(e,t,n,r,i,a,o){let s=[],c=i.keySet,l=i.catchall._zod,u=l.def.type,d=l.optin,f=l.optout,p=0;for(let i in t){if(o&&n.issues.length!==p){if(mh(n,p))break;p=n.issues.length}if(c.has(i))continue;if(i===`__proto__`){u===`never`&&s.push(i);continue}if(u===`never`){s.push(i);continue}let a=l.run({value:t[i],issues:[]},r);a instanceof Promise?e.push(a.then(e=>sy(e,n,i,t,d,f))):sy(a,n,i,t,d,f)}return s.length&&n.issues.push({code:`unrecognized_keys`,keys:s,input:t,inst:a,continue:!0}),e.length?Promise.all(e).then(()=>n):n}var dy=P(`$ZodObject`,(e,t)=>{I.init(e,t);let n=Object.getOwnPropertyDescriptor(t,`shape`),r=n?.get?n.get.raw:t.shape??{};if(r){let e=()=>{let n={...r};return Object.defineProperty(t,"shape",{value:n}),e.raw=n,n};e.raw=r,Object.defineProperty(t,"shape",{get:e})}let i=dm(()=>ly(t));N(e,`propValues`,e=>{let t=e.def.shape,n={};for(let e in t){let r=t[e]._zod;if(r.values){Object.prototype.hasOwnProperty.call(n,e)||pm(n,e,new Set);for(let t of r.values)n[e].add(t);r.optin!==void 0&&n[e].add(void 0)}}return n});let a=Cm,o=t.catchall,s,c=hg.memoizer;c?.attach(e),e._zod.parse=(t,n)=>{s??=i.value;let r=t.value;if(!a(r))return t.issues.push({expected:`object`,code:`invalid_type`,input:r,inst:e}),t;t.value=c?c.alloc(e,t,{},n):{};let l=[],u=s.shape,d=n?.abortEarly,f=t.issues.length;for(let e of s.allKeys){if(d&&t.issues.length!==f){if(mh(t,f))break;f=t.issues.length}if(e===`__proto__`)continue;let i=u[e],a=i._zod.optin,o=i._zod.optout,s=i._zod.run({value:r[e],issues:[]},n);s instanceof Promise?l.push(s.then(n=>sy(n,t,e,r,a,o))):sy(s,t,e,r,a,o)}return o?uy(l,r,t,n,i.value,e,d===!0):l.length?Promise.all(l).then(()=>t):t}}),fy=P(`$ZodObjectJIT`,(e,t)=>{dy.init(e,t);let n=e._zod.parse,r=dm(()=>ly(t)),i=hg.memoizer,a=t=>{let n=r.value,a=n.symbolKeys,o=new c0([`payload`,`ctx`],{shape:t,inst:e,memo:i,syms:a}),s=e=>`shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,c=(e,t)=>`
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;o.write(`const input = payload.value;`);let l=Object.create(null),u=0;for(let e of n.allKeys)l[e]=`key_${u++}`;o.write(i?`const newResult = memo.alloc(inst, payload, {}, ctx);`:`const newResult = {};`);for(let e of n.allKeys){if(e===`__proto__`)continue;let n=l[e],r=typeof e==`symbol`?`syms[${a.indexOf(e)}]`:xm(e),i=`${r} in input`,u=t[e],d=u?._zod?.optin,f=d!==void 0,p=u?._zod?.optout===`optional`;if(o.write(`const ${n} = ${s(r)};`),f&&p){let e=d===`optional`?`${n}_present`:`${n}.value !== undefined || ${n}_present`;o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n,r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `)}else f?(o.write(`
        if (${n}.issues.length) {${c(n,r)}
        }
      `),d===`defaulted`?o.write(`newResult[${r}] = ${n}.value;`):o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)):o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n,r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `)}return o.write(`payload.value = newResult;`),o.write(`return payload;`),o.compile()},o,s=Cm,c=!hg.jitless,l=c&&wm.value,u=t.catchall,d;e._zod.parse=(i,f)=>{d??=r.value;let p=i.value;return s(p)?c&&l&&f?.async===!1&&f.jitless!==!0?(o||=a(t.shape),i=o(i,f),u?uy([],p,i,f,d,e,f?.abortEarly===!0):i):n(i,f):(i.issues.push({expected:`object`,code:`invalid_type`,input:p,inst:e}),i)}});function py(e,t,n,r){for(let n of e)if(n.issues.length===0)return t.value=n.value,t;let i=e.filter(e=>!mh(e));return i.length===1?(t.value=i[0].value,i[0]):(t.issues.push({code:`invalid_union`,input:t.value,inst:n,errors:e.map(e=>e.issues.map(e=>bh(e,r,gg())))}),t)}var my=P(`$ZodUnion`,(e,t)=>{I.init(e,t),N(e,`optin`,e=>e.def.options.some(e=>e._zod.optin===`defaulted`)?`defaulted`:e.def.options.some(e=>e._zod.optin!==void 0)?`optional`:void 0),N(e,`optout`,e=>e.def.options.some(e=>e._zod.optout===`optional`)?`optional`:void 0),N(e,`values`,e=>{if(e.def.options.every(e=>e._zod.values))return new Set(e.def.options.flatMap(e=>Array.from(e._zod.values)))}),N(e,`pattern`,e=>{if(e.def.options.every(e=>e._zod.pattern)){let t=e.def.options.map(e=>e._zod.pattern);return RegExp(`^(${t.map(e=>fm(e.source)).join(`|`)})$`)}});let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(r,i)=>{if(n)return n(r,i);let a=!1,o=[];for(let e of t.options){let t=e._zod.run({value:r.value,issues:[]},i);if(t instanceof Promise)o.push(t),a=!0;else{if(t.issues.length===0)return t;o.push(t)}}return a?Promise.all(o).then(t=>py(t,r,e,i)):py(o,r,e,i)}}),hy=P(`$ZodIntersection`,(e,t)=>{I.init(e,t),e._zod.parse=(e,n)=>{let r=e.value,i=t.left._zod.run({value:r,issues:[]},n),a=t.right._zod.run({value:r,issues:[]},n);return i instanceof Promise||a instanceof Promise?Promise.all([i,a]).then(([t,n])=>_y(e,t,n)):_y(e,i,a)}});function gy(e,t){if(e===t||e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,data:e};if(Tm(e)&&Tm(t)){let n=Object.keys(t),r=Object.keys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};Object.prototype.hasOwnProperty.call(i,`__proto__`)&&delete i.__proto__;for(let n of r){if(n===`__proto__`)continue;let r=gy(e[n],t[n]);if(!r.valid)return{valid:!1,mergeErrorPath:[n,...r.mergeErrorPath]};i[n]=r.data}return{valid:!0,data:i}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let r=0;r<e.length;r++){let i=gy(e[r],t[r]);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};n.push(i.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function _y(e,t,n){let r=new Map,i,a=new Map,o=(e,t)=>{let n;if(e.code===`unrecognized_keys`&&!e.path?.length)i??=e,n=e.keys;else if(e.code===`invalid_key`&&e.origin===`record`&&e.path?.length===1){let t=String(e.path[0]);a.has(t)||a.set(t,e),n=[t]}else return!1;for(let e of n)r.has(e)||r.set(e,{}),r.get(e)[t]=!0;return!0};for(let n of t.issues)o(n,`l`)||e.issues.push(n);for(let t of n.issues)o(t,`r`)||e.issues.push(t);let s=[...r].filter(([,e])=>e.l&&e.r).map(([e])=>e);if(s.length){let t=i?s.filter(e=>i.keys.includes(e)):[];t.length&&e.issues.push({...i,keys:t});for(let n of s)!t.includes(n)&&a.has(n)&&e.issues.push(a.get(n))}let c=gy(t.value,n.value);if(!c.valid){if(mh(e))return e;throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}var vy=P(`$ZodTuple`,(e,t)=>{I.init(e,t);let n=t.items,r=hg.memoizer;r?.attach(e),e._zod.parse=(i,a)=>{let o=i.value;if(!Array.isArray(o))return i.issues.push({input:o,inst:e,expected:`tuple`,code:`invalid_type`}),i;i.value=r?r.alloc(e,i,[],a):[];let s=[],c=yy(n,`optin`),l=yy(n,`optout`);if(!t.rest){if(o.length<c)return i.issues.push({code:`too_small`,minimum:c,inclusive:!0,input:o,inst:e,origin:`array`}),i;o.length>n.length&&i.issues.push({code:`too_big`,maximum:n.length,inclusive:!0,input:o,inst:e,origin:`array`})}let u=Array(n.length),d=t.rest?a?.abortEarly:void 0,f=!1;for(let e=0;e<n.length;e++){let t=n[e]._zod.run({value:o[e],issues:[]},a);t instanceof Promise?s.push(t.then(t=>{u[e]=t})):(u[e]=t,d&&!f&&t.issues.length&&(f=mh(t)))}if(t.rest&&!f){let e=n.length-1,r=o.slice(n.length),c=i.issues.length;for(let n of r){if(d&&i.issues.length!==c){if(mh(i,c))break;c=i.issues.length}e++;let r=t.rest._zod.run({value:n,issues:[]},a);r instanceof Promise?s.push(r.then(t=>by(t,i,e))):by(r,i,e)}}return s.length?Promise.all(s).then(()=>xy(u,i,n,o,l)):xy(u,i,n,o,l)}});function yy(e,t){for(let n=e.length-1;n>=0;n--)if(!(t===`optin`?e[n]._zod.optin!==void 0:e[n]._zod.optout===`optional`))return n+1;return 0}function by(e,t,n){e.issues.length&&t.issues.push(...gh(n,e.issues)),t.value[n]=e.value}function xy(e,t,n,r,i){for(let a=0;a<n.length;a++){let o=e[a],s=a<r.length;if(!s&&a>=i&&n[a]._zod.optin===`optional`){t.value.length=a;break}if(o.issues.length){if(!s&&a>=i){t.value.length=a;break}t.issues.push(...gh(a,o.issues))}t.value[a]=o.value}for(let e=t.value.length-1;e>=r.length&&n[e]._zod.optout===`optional`&&t.value[e]===void 0;e--)t.value.length=e;return t}var Sy=P(`$ZodRecord`,(e,t)=>{I.init(e,t);let n=hg.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{let a=r.value;if(!Tm(a))return r.issues.push({expected:`record`,code:`invalid_type`,input:a,inst:e}),r;let o=[],s=t.keyType._zod.values;if(s&&!t.partial){r.value=n?n.alloc(e,r,{},i):{};let c=new Set,l;for(let n of s)if(typeof n==`string`||typeof n==`number`||typeof n==`symbol`){if(c.add(typeof n==`number`?n.toString():n),n===`__proto__`)continue;let s=t.keyType._zod.run({value:n,issues:[]},i);if(s instanceof Promise)throw Error(`Async schemas not supported in object keys currently`);if(s.issues.length){r.issues.push({code:`invalid_key`,origin:`record`,issues:s.issues.map(e=>bh(e,i,gg())),input:n,path:[n],inst:e});continue}let l=s.value;if(l===`__proto__`)continue;let u=t.valueType._zod.run({value:a[n],issues:[]},i);u instanceof Promise?o.push(u.then(e=>{e.issues.length&&r.issues.push(...gh(n,e.issues)),r.value[l]=e.value})):(u.issues.length&&r.issues.push(...gh(n,u.issues)),r.value[l]=u.value)}for(let e in a)if(!c.has(e)){if(t.mode===`loose`){if(e===`__proto__`)continue;r.value[e]=a[e]}else(l??=[]).push(e)}l&&l.length>0&&r.issues.push({code:`unrecognized_keys`,input:a,inst:e,keys:l,continue:!0})}else{r.value=n?n.alloc(e,r,{},i):{};let c;for(let n of Reflect.ownKeys(a)){if(n===`__proto__`||!Object.prototype.propertyIsEnumerable.call(a,n))continue;let l=t.keyType._zod.run({value:n,issues:[]},i);if(l instanceof Promise)throw Error(`Async schemas not supported in object keys currently`);if(typeof n==`string`&&m1.test(n)&&l.issues.length){let e=t.keyType._zod.run({value:Number(n),issues:[]},i);if(e instanceof Promise)throw Error(`Async schemas not supported in object keys currently`);e.issues.length===0&&(l=e)}if(l.issues.length){t.mode===`loose`?r.value[n]=a[n]:s?(c??=[]).push(n):r.issues.push({code:`invalid_key`,origin:`record`,issues:l.issues.map(e=>bh(e,i,gg())),input:n,path:[n],inst:e});continue}let u=l.value;if(u===`__proto__`)continue;let d=t.valueType._zod.run({value:a[n],issues:[]},i);d instanceof Promise?o.push(d.then(e=>{e.issues.length&&r.issues.push(...gh(n,e.issues)),r.value[u]=e.value})):(d.issues.length&&r.issues.push(...gh(n,d.issues)),r.value[u]=d.value)}c&&c.length>0&&r.issues.push({code:`unrecognized_keys`,input:a,inst:e,keys:c,continue:!0})}return o.length?Promise.all(o).then(()=>r):r}}),Cy=P(`$ZodEnum`,(e,t)=>{I.init(e,t);let n=sm(t.entries),r=new Set(n);e._zod.values=r,N(e,`pattern`,e=>{let t=sm(e.def.entries).filter(e=>eh.has(typeof e));return RegExp(t.length?`^(${t.map(e=>th(e.toString())).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(t,i)=>{let a=t.value;return r.has(a)||t.issues.push({code:`invalid_value`,values:n,input:a,inst:e}),t}}),wy=P(`$ZodLiteral`,(e,t)=>{I.init(e,t);let n=new Set(t.values);e._zod.values=n,N(e,`pattern`,e=>{let t=e.def.values;return RegExp(t.length?`^(${t.map(e=>typeof e==`string`?th(e):e?th(e.toString()):String(e)).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(r,i)=>{let a=r.value;return n.has(a)||r.issues.push({code:`invalid_value`,values:t.values,input:a,inst:e}),r}}),Ty=P(`$ZodTransform`,(e,t)=>{I.init(e,t),e._zod.optin=`optional`,hg.memoizer?.guard(e),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new mg(e.constructor.name);let i=t.transform(n.value,n);if(r.async)return(i instanceof Promise?i:Promise.resolve(i)).then(e=>(n.value=e,n));if(i instanceof Promise)throw new pg;return n.value=i,n}});function Ey(e,t){return e.value=t.issues.length?void 0:t.value,e}var e2=P(`$ZodOptional`,(e,t)=>{I.init(e,t),N(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),e._zod.optout=`optional`,N(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t,void 0]):void 0}),N(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${fm(t.source)})?$`):void 0}),e._zod.parse=(e,n)=>{if(e.value===void 0){if(t.innerType._zod.optin!==`defaulted`)return e;let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(t=>Ey(e,t)):Ey(e,r)}return t.innerType._zod.run(e,n)}}),t2=P(`$ZodExactOptional`,(e,t)=>{e2.init(e,t),N(e,`values`,e=>e.def.innerType._zod.values),N(e,`pattern`,e=>e.def.innerType._zod.pattern),e._zod.parse=(e,n)=>t.innerType._zod.run(e,n)}),n2=P(`$ZodNullable`,(e,t)=>{I.init(e,t),N(e,`optin`,e=>e.def.innerType._zod.optin),N(e,`optout`,e=>e.def.innerType._zod.optout),N(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${fm(t.source)}|null)$`):void 0}),N(e,`values`,e=>e.def.innerType._zod.values?new Set([...e.def.innerType._zod.values,null]):void 0),e._zod.parse=(e,n)=>e.value===null?e:t.innerType._zod.run(e,n)}),r2=P(`$ZodDefault`,(e,t)=>{I.init(e,t),e._zod.optin=`defaulted`,N(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);if(e.value===void 0)return e.value=t.defaultValue,e;let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(e=>i2(e,t)):i2(r,t)}});function i2(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}var a2=P(`$ZodPrefault`,(e,t)=>{I.init(e,t),e._zod.optin=`defaulted`,N(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>(n.direction===`backward`||e.value===void 0&&(e.value=t.defaultValue),t.innerType._zod.run(e,n))}),o2=P(`$ZodNonOptional`,(e,t)=>{I.init(e,t),N(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t].filter(e=>e!==void 0)):void 0}),e._zod.parse=(n,r)=>{let i=t.innerType._zod.run(n,r);return i instanceof Promise?i.then(t=>s2(t,e)):s2(i,e)}});function s2(e,t){return!e.issues.length&&e.value===void 0&&e.issues.push({code:`invalid_type`,expected:`nonoptional`,input:e.value,inst:t}),e}function c2(e,t,n,r){return t.issues.length?(e.value=n.catchValue({...t,value:e.value,error:{issues:t.issues.map(e=>bh(e,r,gg()))},input:e.value}),e):(e.value=t.value,t.memo&&(e.memo=!0),e)}var l2=P(`$ZodCatch`,(e,t)=>{I.init(e,t),N(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),N(e,`optout`,e=>e.def.innerType._zod.optout),N(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(r=>c2(e,r,t,n)):c2(e,r,t,n)}}),u2=P(`$ZodPipe`,(e,t)=>{I.init(e,t),N(e,`values`,e=>e.def.in._zod.values),N(e,`optin`,e=>e.def.in._zod.optin),N(e,`optout`,e=>e.def.out._zod.optout),N(e,`propValues`,e=>e.def.in._zod.propValues),e._zod.parse=(e,n)=>{if(n.direction===`backward`){let r=t.out._zod.run(e,n);return r instanceof Promise?r.then(e=>d2(e,t.in,n)):d2(r,t.in,n)}let r=t.in._zod.run(e,n);return r instanceof Promise?r.then(e=>d2(e,t.out,n)):d2(r,t.out,n)}});function d2(e,t,n){return e.issues.some(e=>e.code!==`unrecognized_keys`)?(e.aborted=!0,e):t._zod.run({value:e.value,issues:e.issues},n)}var f2=P(`$ZodReadonly`,(e,t)=>{I.init(e,t),N(e,`propValues`,e=>e.def.innerType._zod.propValues),N(e,`values`,e=>e.def.innerType._zod.values),N(e,`optin`,e=>e.def.innerType?._zod?.optin),N(e,`optout`,e=>e.def.innerType?._zod?.optout),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(p2):p2(r)}});function p2(e){return e.memo||(e.value=Object.freeze(e.value)),e}var m2=P(`$ZodCustom`,(e,t)=>{F.init(e,t),I.init(e,t),e._zod.parse=(e,t)=>e,e._zod.check=n=>{let r=n.value,i=t.fn(r);if(i instanceof Promise)return i.then(t=>h2(t,n,r,e));h2(i,n,r,e)}});function h2(e,t,n,r){if(!e){let e={code:`custom`,input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(e.params=r._zod.def.params),t.issues.push(Th(e))}}var g2=class extends Error{constructor(){super(`Cannot parse a reference cycle that closes through a transform`),this.name=`ZodCyclicError`}},_2=`~memo`,v2=[];function y2(e){return typeof e==`object`&&!!e}function b2(e){return e.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}var x2=new WeakMap,S2=0,C2=1,w2=2;function T2(e,t,n){let r=x2.get(e);if(r!==void 0)return r?w2:S2;if(t.has(e))return w2;t.add(e);let i=S2,a=e=>{if(i!==w2&&e?._zod){let r=T2(e,t,n);r>i&&(i=r)}},o=(e,r)=>{let i=S2;for(let a of Reflect.ownKeys(e)){let o=Object.getOwnPropertyDescriptor(e,a);if(r&&!o.enumerable)continue;let s=o.get?C2:o.value?._zod?T2(o.value,t,n):S2;s>i&&(i=s)}return i},s=e=>{e>i&&(i=e)},c=e._zod.def;switch(c.type){case`object`:{let e=mm(c);s(e?o(e,!0):C2),a(c.catchall);break}case`array`:a(c.element);break;case`tuple`:for(let e of c.items)a(e);a(c.rest);break;case`record`:case`map`:a(c.keyType),a(c.valueType);break;case`set`:a(c.valueType);break;case`union`:for(let e of c.options)a(e);break;case`intersection`:a(c.left),a(c.right);break;case`optional`:case`nullable`:case`default`:case`prefault`:case`catch`:case`readonly`:case`nonoptional`:case`promise`:case`success`:a(c.innerType);break;case`pipe`:a(c.in),a(c.out);break;case`function`:a(c.input),a(c.output);break;case`lazy`:{let r=c._cachedInner??(n?e._zod.innerType:void 0);s(r?T2(r,t,!1):C2);break}case`template_literal`:case`string`:case`number`:case`int`:case`boolean`:case`bigint`:case`symbol`:case`undefined`:case`null`:case`void`:case`never`:case`any`:case`unknown`:case`date`:case`nan`:case`enum`:case`literal`:case`file`:case`transform`:case`custom`:break;default:for(let e in c){let t=Object.getOwnPropertyDescriptor(c,e);if(!t||t.get)continue;let n=t.value;if(n&&typeof n==`object`){if(n._zod)a(n);else if(Array.isArray(n))for(let e of n)a(e)}}}return t.delete(e),function(e,t){return t!==C2&&x2.set(e,t===w2),t}(e,i)}var E2,e4=[],t4={alloc(e,t,n){let r=E2;if(!r)return n;E2=void 0;let i={value:n,issues:null};return r.set(t.value,i),e4.push(i),n},guard(e){var t;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,n=(e,n)=>{if(n.direction!==`backward`&&function(e,t){let n=e[_2]?.backEdges;return n!==void 0&&y2(t)&&n.has(t)}(n,e.value))throw new g2;return t(e,n)};e._zod.parse=n,e._zod.run===t&&(e._zod.run=n)})},attach(e){var t;let n,r=!1,i,a;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,o=(s,c)=>{if(n===void 0){let i=T2(e,new Set,!1);if(i===S2)return e._zod.parse=t,e._zod.run===o&&(e._zod.run=t),t(s,c);i===w2||r?n=!0:r=!0}let l=s.value;if(!y2(l))return t(s,c);let u=c[_2],d;u||(u={buckets:new WeakMap,backEdges:void 0},c[_2]=u),i===c?d=a:(d=function(e,t){let n=e.buckets.get(t);return n||(n=new WeakMap,e.buckets.set(t,n)),n}(u,e),i=c,a=d);let f=d.get(l);if(f)return s.value=f.value,f.issues?f.issues.length&&s.issues.push(...b2(f.issues)):(s.memo=!0,u.backEdges??(u.backEdges=new WeakSet),u.backEdges.add(f.value)),s;E2=d;let p=e4.length,m=t(s,c);E2=void 0;let h=e4.length>p?e4.pop():void 0;return m instanceof Promise?m.then(e=>(h&&(h.issues=e.issues.length?b2(e.issues):v2),e)):(h&&(h.issues=m.issues.length?b2(m.issues):v2),m)};e._zod.parse=o,e._zod.run===t&&(e._zod.run=o)})}},n4=()=>{let e={string:{unit:`characters`,verb:`to have`},file:{unit:`bytes`,verb:`to have`},array:{unit:`items`,verb:`to have`},set:{unit:`items`,verb:`to have`},map:{unit:`entries`,verb:`to have`}};function t(t){return e[t]??null}let n={regex:`input`,email:`email address`,url:`URL`,emoji:`emoji`,uuid:`UUID`,uuidv4:`UUIDv4`,uuidv6:`UUIDv6`,nanoid:`nanoid`,guid:`GUID`,cuid:`cuid`,cuid2:`cuid2`,ulid:`ULID`,xid:`XID`,ksuid:`KSUID`,datetime:`ISO datetime`,date:`ISO date`,time:`ISO time`,duration:`ISO duration`,ipv4:`IPv4 address`,ipv6:`IPv6 address`,mac:`MAC address`,cidrv4:`IPv4 range`,cidrv6:`IPv6 range`,base64:`base64-encoded string`,base64url:`base64url-encoded string`,json_string:`JSON string`,e164:`E.164 number`,currency_code:`currency code`,credit_card:`credit card number`,iban:`IBAN`,jwt:`JWT`,template_literal:`input`},r={nan:`NaN`};function i(e,t){return e===`number`&&typeof t==`number`&&!Number.isFinite(t)?String(t):r[e]??e}return e=>{switch(e.code){case`invalid_type`:return`Invalid input: expected ${i(e.expected)}, received ${i(wh(e.input),e.input)}`;case`invalid_value`:return e.values.length===1?`Invalid input: expected ${rh(e.values[0])}`:`Invalid option: expected one of ${cm(e.values,`|`)}`;case`too_big`:{let n=e.exact?`exactly `:e.inclusive?`<=`:`<`,r=t(e.origin);return r?`Too big: expected ${e.origin??`value`} to have ${n}${e.maximum.toString()} ${r.unit??`elements`}`:`Too big: expected ${e.origin??`value`} to be ${n}${e.maximum.toString()}`}case`too_small`:{let n=e.exact?`exactly `:e.inclusive?`>=`:`>`,r=t(e.origin);return r?`Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}`:`Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`}case`invalid_format`:{let t=e;return t.format===`starts_with`?`Invalid string: must start with "${t.prefix}"`:t.format===`ends_with`?`Invalid string: must end with "${t.suffix}"`:t.format===`includes`?`Invalid string: must include "${t.includes}"`:t.format===`regex`?`Invalid string: must match pattern ${t.pattern}`:`Invalid ${n[t.format]??e.format}`}case`not_multiple_of`:return`Invalid number: must be a multiple of ${e.divisor}`;case`unrecognized_keys`:return`Unrecognized key${e.keys.length>1?`s`:``}: ${cm(e.keys,`, `)}`;case`invalid_key`:return`Invalid key in ${e.origin}`;case`invalid_union`:return e.options&&Array.isArray(e.options)&&e.options.length>0?`Invalid discriminator value. Expected ${e.options.map(e=>`'${e}'`).join(` | `)}`:e.inclusive===!1?`Invalid input: more than one option matched`:`Invalid input`;case`invalid_element`:return`Invalid value in ${e.origin}`;default:return`Invalid input`}}},r4,i4=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){let n=t[0];return this._map.set(e,n),n&&typeof n==`object`&&`id`in n&&this._idmap.set(n.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){let t=this._map.get(e);return t&&typeof t==`object`&&`id`in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){let t=e._zod.parent;if(t){let n={...this.get(t)??{}};delete n.id;let r={...n,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}};(r4=globalThis).__zod_globalRegistry??(r4.__zod_globalRegistry=new i4);var a4=globalThis.__zod_globalRegistry;function o4(e){return e.checks&&=[...e.checks],e}function s4(e,t){return new b1({check:`less_than`,...M(t),value:e,inclusive:!1})}function c4(e,t){return new b1({check:`less_than`,...M(t),value:e,inclusive:!0})}function l4(e,t){return new x1({check:`greater_than`,...M(t),value:e,inclusive:!1})}function u4(e,t){return new x1({check:`greater_than`,...M(t),value:e,inclusive:!0})}function d4(e,t){return new S1({check:`multiple_of`,...M(t),value:e})}function f4(e,t){return new w1({check:`max_length`,...M(t),maximum:e})}function p4(e,t){return new T1({check:`min_length`,...M(t),minimum:e})}function m4(e,t){return new E1({check:`length_equals`,...M(t),length:e})}function h4(e){return new s0({check:`overwrite`,tx:e})}function g4(e,t){let n=function(e,t){let n=new F({check:`custom`,...M(t)});return n._zod.check=e,n}(t=>(t.addIssue=e=>{if(typeof e==`string`)t.issues.push(Th(e,t.value,n._zod.def));else{let r=e;r.fatal&&(r.continue=!1),r.code??=`custom`,`input`in r||(r.input=t.value),r.inst??=n,r.continue??=!n._zod.def.abort,t.issues.push(Th(r))}},e(t.value,t)),t);return n}function _4(e,...t){for(let n of t)for(let t of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n,t)&&pm(e,t,n[t]);return e}function v4(e){let t=e?.target??`draft-2020-12`;return t===`draft-4`&&(t=`draft-04`),t===`draft-7`&&(t=`draft-07`),{processors:e.processors??{},metadataRegistry:e?.metadata??a4,target:t,unrepresentable:e?.unrepresentable??`throw`,override:e?.override??(()=>{}),io:e?.io??`output`,counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??`ref`,reused:e?.reused??`inline`,intersections:[],deferred:[],external:e?.external??void 0}}function y4(e,t,n,r,i){let a=typeof t.unrepresentable==`function`?t.unrepresentable({zodSchema:e,path:r.path,message:i}):t.unrepresentable;if(a===`any`)return!1;if(a===void 0||a===`throw`)throw Error(i);return Object.assign(n,a),!0}function R(e,t,n={path:[],schemaPath:[]}){var r;let i=e._zod.def,a=t.seen.get(e);if(a)return a.count++,n.schemaPath.includes(e)&&(a.cycle=n.path),a.schema;let o={schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,o),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let s=e._zod.toJSONSchema?.();if(s)o.schema=s;else{let r={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,o.schema,r);else{let n=o.schema,a=t.processors[i.type];if(!a)throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);a(e,t,n,r)}let a=e._zod.parent;a&&(o.ref||=a,R(a,t,r),t.seen.get(a).isParent=!0)}let c=t.metadataRegistry.get(e);return c&&_4(o.schema,c),t.io===`input`&&z(e)&&(delete o.schema.examples,delete o.schema.default),t.io===`input`&&`_prefault`in o.schema&&((r=o.schema).default??(r.default=o.schema._prefault)),delete o.schema._prefault,t.seen.get(e).schema}function b4(e){return e.replace(/~/g,`~0`).replace(/\//g,`~1`)}function x4(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);if(e.external&&e.sharedDefsExtractedFor===e.external)return;let r=new Map;for(let t of e.seen.entries()){let n=e.metadataRegistry.get(t[0])?.id;if(n){let e=r.get(n);if(e&&e!==t[0])throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(n,t[0])}}let i=t=>{let r=e.target===`draft-2020-12`?`$defs`:`definitions`;if(e.external){let n=e.external.registry.get(t[0])?.id,i=e.external.uri??(e=>e);if(n)return{ref:i(n)};let a=t[1].defId??t[1].schema.id??`schema${e.counter++}`;return t[1].defId=a,{defId:a,ref:`${i(`__shared`)}#/${r}/${b4(a)}`}}let i=`#/${r}/`;if(t[1]===n&&!t[1].schema.id)return{ref:`#`};let a=t[1].schema.id??`__schema${e.counter++}`;return{defId:a,ref:i+b4(a)}},a=e=>{if(e[1].schema.$ref)return;let t=e[1],{ref:n,defId:r}=i(e);t.def={...t.schema},r&&(t.defId=r);let a=t.schema;for(let e in a)delete a[e];a.$ref=n};if(e.cycles===`throw`)for(let t of e.seen.entries()){let e=t[1];if(e.cycle)throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let n of e.seen.entries()){let r=n[1];if(t===n[0])a(n);else{if(e.external){let r=e.external.registry.get(n[0])?.id;if(t!==n[0]&&r){a(n);continue}}(e.metadataRegistry.get(n[0])?.id||r.cycle||r.count>1&&e.reused===`ref`)&&a(n)}}e.external&&(e.sharedDefsExtractedFor=e.external)}function S4(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let n=[];for(let e of t){if(!e||typeof e!=`object`)return;S4(e);let t=Object.keys(e);if(t.length!==1||t[0]!==`type`)return;let r=e.type;for(let e of Array.isArray(r)?r:[r]){if(typeof e!=`string`)return;n.includes(e)||n.push(e)}}delete e.anyOf,e.type=n.length===1?n[0]:n}var C4=new Set([`type`,`properties`,`required`,`additionalProperties`]),w4=[`oneOf`,`anyOf`];function T4(e){let t=e.additionalProperties;return t===void 0||t===!1||typeof t!=`object`||!t?null:Object.keys(t).length?t:null}function E4(e){let t=[];for(let n of e){if(typeof n!=`object`||n.type!==`object`)return null;for(let e in n)if(!C4.has(e))return null;t.push(n)}let n={},r=new Set;for(let e of t){for(let r in e.properties){if(Object.prototype.hasOwnProperty.call(n,r))continue;let e=[];for(let n of t){let t=n.properties?.[r]??T4(n);t!=null&&(e.some(e=>JSON.stringify(e)===JSON.stringify(t))||e.push(t))}pm(n,r,e.length===1?e[0]:E4(e)??{allOf:e})}for(let t of e.required??[])r.add(t)}let i={type:`object`,properties:n};if(r.size&&(i.required=[...r]),t.every(e=>e.additionalProperties===!1))i.additionalProperties=!1;else{let e=[];for(let n of t){let t=T4(n);t&&!e.some(e=>JSON.stringify(e)===JSON.stringify(t))&&e.push(t)}e.length===1?i.additionalProperties=e[0]:e.length>1&&(i.additionalProperties={allOf:e})}return i}function e3(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let t of C4)if(t in e)return;let n=t.filter(e=>w4.some(t=>Array.isArray(e[t]))),r=null;if(!n.length)r=E4(t);else{let e=n[0],i=w4.find(t=>Array.isArray(e[t]));if(Object.keys(e).length!==1)return;let a=t.filter(t=>t!==e),o=e[i].map(e=>E4([...a,e]));if(o.some(e=>!e))return;r={[i]:o}}r&&(delete e.allOf,_4(e,r))}function t3(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);let r=t=>{let n=e.seen.get(t);if(n.ref===null)return;let i=n.def??n.schema,a={...i},o=n.ref;if(n.ref=null,o){r(o);let n=e.seen.get(o),s=n.schema;if(s.$ref&&(e.target===`draft-07`||e.target===`draft-04`||e.target===`openapi-3.0`)?(i.allOf=i.allOf??[],i.allOf.push(s)):_4(i,s),_4(i,a),t._zod.parent===o)for(let e in i)e!==`$ref`&&e!==`allOf`&&(e in a||delete i[e]);if(s.$ref&&n.def)for(let e in i)e!==`$ref`&&e!==`allOf`&&e in n.def&&JSON.stringify(i[e])===JSON.stringify(n.def[e])&&delete i[e]}let s=t._zod.parent;if(s&&s!==o){r(s);let t=e.seen.get(s);if(t?.schema.$ref&&(i.$ref=t.schema.$ref,t.def))for(let e in i)e!==`$ref`&&e!==`allOf`&&e in t.def&&JSON.stringify(i[e])===JSON.stringify(t.def[e])&&delete i[e]}e.override({zodSchema:t,jsonSchema:i,path:n.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let t of[...e.seen.entries()].reverse())r(t[0]);if(e.target!==`openapi-3.0`)for(let t of e.seen.entries())S4(t[1].def??t[1].schema);for(let t of e.deferred)t();if(e.intersections.length){let t=new Map;for(let n of e.seen.values())for(let e of[n.schema,n.def]){let n=e?.allOf;if(!Array.isArray(n))continue;let r=t.get(n);r?r.push(e):t.set(n,[e])}for(let n of e.intersections)for(let e of t.get(n)??[])e3(e)}}let i={};if(e.target===`draft-2020-12`?i.$schema=`https://json-schema.org/draft/2020-12/schema`:e.target===`draft-07`?i.$schema=`http://json-schema.org/draft-07/schema#`:e.target===`draft-04`?i.$schema=`http://json-schema.org/draft-04/schema#`:e.target,e.external?.uri){let n=e.external.registry.get(t)?.id;if(!n)throw Error("Schema is missing an `id` property");i.$id=e.external.uri(n)}_4(i,n.defId?n.schema:n.def??n.schema);let a=e.metadataRegistry.get(t)?.id;a!==void 0&&i.id===a&&delete i.id;let o=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let t of e.seen.entries()){let e=t[1];e.def&&e.defId&&(e.def.id===e.defId&&delete e.def.id,pm(o,e.defId,e.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(o).length>0&&(e.target===`draft-2020-12`?i.$defs=o:i.definitions=o);try{let n=JSON.parse(JSON.stringify(i));return Object.defineProperty(n,"~standard",{value:{...t[`~standard`],jsonSchema:{input:r3(t,`input`,e.processors),output:r3(t,`output`,e.processors)}},enumerable:!1,writable:!1}),n}catch{throw Error(`Error converting schema to JSON.`)}}function z(e,t){let n=t??{seen:new Set};if(n.seen.has(e))return!1;n.seen.add(e);let r=e._zod.def;if(r.type===`transform`)return!0;if(r.type===`array`)return z(r.element,n);if(r.type===`set`)return z(r.valueType,n);if(r.type===`lazy`)return z(r.getter(),n);if(r.type===`promise`||r.type===`optional`||r.type===`nonoptional`||r.type===`nullable`||r.type===`readonly`||r.type==="default"||r.type===`prefault`||r.type===`catch`)return z(r.innerType,n);if(r.type===`intersection`)return z(r.left,n)||z(r.right,n);if(r.type===`record`||r.type===`map`)return z(r.keyType,n)||z(r.valueType,n);if(r.type===`pipe`)return e._zod.traits.has(`$ZodCodec`)?!0:z(r.in,n)||z(r.out,n);if(r.type===`object`){for(let e in r.shape)if(z(r.shape[e],n))return!0;return!1}if(r.type===`union`){for(let e of r.options)if(z(e,n))return!0;return!1}if(r.type===`tuple`){for(let e of r.items)if(z(e,n))return!0;return!!(r.rest&&z(r.rest,n))}return!1}var n3=(e,t={})=>n=>{let r=v4({...n,processors:t});return R(e,r),x4(r,e),t3(r,e)},r3=(e,t,n={})=>r=>{let{libraryOptions:i,target:a}=r??{},o=v4({...i??{},target:a,io:t,processors:n});return R(e,o),x4(o,e),t3(o,e)},i3=(e,t,n)=>{(e[t]===void 0||n>e[t])&&(e[t]=n)},a3=(e,t,n)=>{(e[t]===void 0||n<e[t])&&(e[t]=n)},o3=(e,t)=>{i3(e,`minimum`,t),a3(e,`maximum`,t)},s3=(e,t)=>{e.multipleOf??=[],e.multipleOf.includes(t)||e.multipleOf.push(t)},c3=(e,t)=>{e.patterns??=new Set,e.patterns.add(t)},l3=(e,t)=>{e.mime=e.mime?e.mime.filter(e=>t.includes(e)):[...t]},u3=(e,t)=>{e.format=t,t.includes(`int`)&&(e.isInt=!0)},d3=(e,t)=>i3(e,`minimum`,t.minimum),f3=(e,t)=>a3(e,`maximum`,t.maximum),p3=e=>(t,n)=>{u3(t,n.format);let[r,i]=e[n.format];i3(t,`minimum`,r),a3(t,`maximum`,i)},m3={greater_than:(e,t)=>i3(e,t.inclusive?`minimum`:`exclusiveMinimum`,t.value),less_than:(e,t)=>a3(e,t.inclusive?`maximum`:`exclusiveMaximum`,t.value),multiple_of:(e,t)=>s3(e,t.value),number_format:p3(ih),bigint_format:p3(ah),min_length:d3,max_length:f3,length_equals:(e,t)=>o3(e,t.length),min_size:d3,max_size:f3,size_equals:(e,t)=>o3(e,t.size),string_format:(e,t)=>{u3(e,t.format),t.pattern&&c3(e,t.pattern),(t.format===`base64`||t.format===`base64url`)&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>l3(e,t.mime)};function h3(e){let t={},n=e._zod.def,r=e._zod.traits.has(`$ZodCheck`)?[e,...n.checks??[]]:n.checks??[];for(let e of r)m3[e._zod.def.check]?.(t,e._zod.def);let i=e._zod.bag;i.minimum!==void 0&&i3(t,`minimum`,i.minimum),i.exclusiveMinimum!==void 0&&i3(t,`exclusiveMinimum`,i.exclusiveMinimum),i.maximum!==void 0&&a3(t,`maximum`,i.maximum),i.exclusiveMaximum!==void 0&&a3(t,`exclusiveMaximum`,i.exclusiveMaximum),i.multipleOf!==void 0&&s3(t,i.multipleOf),i.format!==void 0&&(t.format??=i.format,i.format.includes(`int`)&&(t.isInt=!0)),i.mime&&l3(t,i.mime);for(let e of i.patterns??[])c3(t,e);return t}var g3={guid:`uuid`,url:`uri`,datetime:`date-time`,json_string:`json-string`,regex:``},_3=new Map([[_v,i1],[yv,a1]]),v3=e=>_3.get(e)??e,y3=(e,t,n,r)=>{let i=n;i.type=`string`;let{minimum:a,maximum:o,format:s,patterns:c,contentEncoding:l,laxFormat:u}=h3(e);if(typeof a==`number`&&(i.minLength=a),typeof o==`number`&&(i.maxLength=o),s&&(i.format=g3[s]??s,i.format===``&&delete i.format,s===`time`||u)&&delete i.format,l&&(i.contentEncoding=l),c&&c.size>0){let e=[...c].map(v3);e.length===1?i.pattern=e[0].source:e.length>1&&(i.allOf=[...e.map(e=>({...t.target===`draft-07`||t.target===`draft-04`||t.target===`openapi-3.0`?{type:`string`}:{},pattern:e.source}))])}},b3=(e,t,n,r)=>{let i=n,{minimum:a,maximum:o,multipleOf:s,exclusiveMaximum:c,exclusiveMinimum:l,isInt:u}=h3(e);i.type=u?`integer`:`number`;let d=typeof l==`number`&&l>=(a??-1/0),f=typeof c==`number`&&c<=(o??1/0),p=t.target===`draft-04`||t.target===`openapi-3.0`;if(d?p?(i.minimum=l,i.exclusiveMinimum=!0):i.exclusiveMinimum=l:typeof a==`number`&&(i.minimum=a),f?p?(i.maximum=c,i.exclusiveMaximum=!0):i.exclusiveMaximum=c:typeof o==`number`&&(i.maximum=o),s){let n=new Set;for(let a of s)Number.isFinite(a)&&a!==0?n.add(Math.abs(a)):y4(e,t,i,r,`A multipleOf divisor of ${a} cannot be represented in JSON Schema`);let[a,...o]=n;a!==void 0&&(i.multipleOf=a),o.length&&(i.allOf=[...i.allOf??[],...o.map(e=>({multipleOf:e}))])}},x3=(e,t,n,r)=>{n.type=`boolean`},S3=(e,t,n,r)=>{n.not={}},C3=(e,t,n,r)=>{let i=sm(e._zod.def.entries);i.length===0?n.not={}:(i.every(e=>typeof e==`number`)&&(n.type=`number`),i.every(e=>typeof e==`string`)&&(n.type=`string`),n.enum=i)},w3=(e,t,n,r)=>{let i=e._zod.def;if(i.values.length===0){n.not={};return}let a=[];for(let o of i.values)if(o===void 0){if(y4(e,t,n,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof o==`bigint`){if(y4(e,t,n,r,`BigInt literals cannot be represented in JSON Schema`))return;a.push(Number(o))}else a.push(o);if(a.length!==0){if(a.length===1){let e=a[0];n.type=e===null?`null`:typeof e,t.target===`draft-04`||t.target===`openapi-3.0`?n.enum=[e]:n.const=e}else a.every(e=>typeof e==`number`)&&(n.type=`number`),a.every(e=>typeof e==`string`)&&(n.type=`string`),a.every(e=>typeof e==`boolean`)&&(n.type=`boolean`),a.every(e=>e===null)&&(n.type=`null`),n.enum=a}},T3=(e,t,n,r)=>{y4(e,t,n,r,`Custom types cannot be represented in JSON Schema`)},E3=(e,t,n,r)=>{y4(e,t,n,r,`Transforms cannot be represented in JSON Schema`)},e6=(e,t,n,r)=>{let i=n,a=e._zod.def,{minimum:o,maximum:s}=h3(e);typeof o==`number`&&(i.minItems=o),typeof s==`number`&&(i.maxItems=s),i.type=`array`,i.items=R(a.element,t,{...r,path:[...r.path,`items`]})};function t6(e){let t=e._zod.def;return t.type===`pipe`&&t.in._zod.traits.has(`$ZodTransform`)?t6(t.out):t.type===`catch`?t6(t.innerType):e._zod.optin}var n6=(e,t,n,r)=>{let i=n,a=e._zod.def,o=a.shape;if(Object.getOwnPropertySymbols(o).length&&y4(e,t,i,r,`Symbol keys cannot be represented in JSON Schema`))return;i.type=`object`,i.properties={};for(let e in o)pm(i.properties,e,R(o[e],t,{...r,path:[...r.path,`properties`,e]}));let s=[];for(let e of Object.keys(o)){let n=a.shape[e];(t.io===`input`?t6(n)===void 0:n._zod.optout===void 0)&&s.push(e)}s.length>0&&(i.required=s),a.catchall?._zod.def.type===`never`?i.additionalProperties=!1:a.catchall?a.catchall&&(i.additionalProperties=R(a.catchall,t,{...r,path:[...r.path,`additionalProperties`]})):t.io===`output`&&(i.additionalProperties=!1)},r6=(e,t,n,r)=>{let i=e._zod.def,a=i.inclusive===!1,o=i.options.map((e,n)=>R(e,t,{...r,path:[...r.path,a?`oneOf`:`anyOf`,n]}));a?n.oneOf=o:n.anyOf=o},i6=(e,t,n,r)=>{let i=e._zod.def,a=R(i.left,t,{...r,path:[...r.path,`allOf`,0]}),o=R(i.right,t,{...r,path:[...r.path,`allOf`,1]}),s=e=>`allOf`in e&&Object.keys(e).length===1,c=[...s(a)?a.allOf:[a],...s(o)?o.allOf:[o]];n.allOf=c,t.intersections.push(c)},a6=(e,t,n,r)=>{let i=n,a=e._zod.def;i.type=`array`;let o=t.target===`draft-2020-12`?`prefixItems`:`items`,s=t.target===`draft-2020-12`||t.target===`openapi-3.0`?`items`:`additionalItems`,c=a.items.map((e,n)=>R(e,t,{...r,path:[...r.path,o,n]})),l=a.rest?R(a.rest,t,{...r,path:[...r.path,s,...t.target===`openapi-3.0`?[a.items.length]:[]]}):null,u=a.items.length;for(;u>0;){let e=a.items[u-1];if(!(t.io===`input`?t6(e)!==void 0:e._zod.optout===`optional`))break;u--}let d=a.items.length,f=!a.rest;t.target===`draft-2020-12`?(i.prefixItems=c,f?i.items=!1:l&&(i.items=l),u>0&&(i.minItems=u),f&&(i.maxItems=d)):t.target===`openapi-3.0`?(i.items={anyOf:c},l&&i.items.anyOf.push(l),u>0&&(i.minItems=u),f&&(i.maxItems=d)):(i.items=c,f?i.additionalItems=!1:l&&(i.additionalItems=l),u>0&&(i.minItems=u),f&&(i.maxItems=d));let{minimum:p,maximum:m}=h3(e);typeof p==`number`&&(i.minItems=p),typeof m==`number`&&(i.maxItems=m)};function o6(e,t,n){if(t.$ref){if(n.has(t))return t;n.add(t);let r=e.get(t)?.def;if(!r)return t;let i=o6(e,r,n);return i===r?t:i}for(let r of[`anyOf`,`oneOf`]){let i=t[r];if(!Array.isArray(i))continue;let a=i.map(t=>o6(e,t,n));a.some((e,t)=>e!==i[t])&&(t={...t,[r]:a})}let r=Array.isArray(t.type)?t.type:[t.type],i=!r.includes(`string`)&&r.some(e=>e===`number`||e===`integer`),a=t.enum??(t.const===void 0?void 0:[t.const]);if(!i&&!a?.some(e=>typeof e==`number`))return t;let{minimum:o,maximum:s,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:u,format:d,id:f,...p}=t;return p.enum?p.enum=p.enum.map(e=>typeof e==`number`?String(e):e):typeof p.const==`number`&&(p.const=String(p.const)),i&&(p.type=`string`,a||(p.pattern=(r.includes(`number`)?m1:p1).source)),p}var s6=new WeakMap;function c6(e){let t=new Map;for(let n of e.seen.values())n.def&&!t.has(n.schema)&&t.set(n.schema,n);let n=new Map;for(let r of s6.get(e)??[]){let i=e.seen.get(r),a=(i?.def??i?.schema)?.propertyNames;if(!a||a===!0||n.has(a))continue;let o=o6(t,a,new Set);o!==a&&n.set(a,o)}if(n.size)for(let t of e.seen.values())for(let e of[t.schema,t.def]){let t=e&&n.get(e.propertyNames);t&&(e.propertyNames=t)}}var l6=(e,t,n,r)=>{let i=n,a=e._zod.def;i.type=`object`;let o=a.keyType,s=h3(o).patterns;if(a.mode===`loose`&&s&&s.size>0){let e=R(a.valueType,t,{...r,path:[...r.path,`patternProperties`,`*`]});i.patternProperties={};for(let t of s)pm(i.patternProperties,v3(t).source,e)}else{if(t.target===`draft-07`||t.target===`draft-2020-12`){i.propertyNames=R(a.keyType,t,{...r,path:[...r.path,`propertyNames`]});let n=s6.get(t);n||(n=[],s6.set(t,n),t.deferred.push(()=>c6(t))),n.push(e)}i.additionalProperties=R(a.valueType,t,{...r,path:[...r.path,`additionalProperties`]})}let c=o._zod.values,l=t.io===`input`&&t6(a.valueType)!==void 0;if(c&&!a.partial&&!l){let e=[...c].filter(e=>typeof e==`string`||typeof e==`number`);e.length>0&&(i.required=e.map(String))}},u6=(e,t,n,r)=>{let i=e._zod.def,a=R(i.innerType,t,r),o=t.seen.get(e);t.target===`openapi-3.0`?(o.ref=i.innerType,n.nullable=!0):n.anyOf=[a,{type:`null`}]},d6=(e,t,n,r)=>{let i=e._zod.def;R(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},f6=Symbol();function p6(e,t,n,r,i){let a=!1,o=JSON.stringify(e,(e,t)=>typeof t==`bigint`?(a=!0,null):t);return a?(y4(t,n,r,i,`BigInt defaults cannot be represented in JSON Schema`),f6):JSON.parse(o)}var m6=(e,t,n,r)=>{let i=e._zod.def;R(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o=p6(i.defaultValue,e,t,n,r);o!==f6&&(n.default=o)},h6=(e,t,n,r)=>{let i=e._zod.def;R(i.innerType,t,r);let a=t.seen.get(e);if(a.ref=i.innerType,t.io!==`input`)return;let o=p6(i.defaultValue,e,t,n,r);o!==f6&&(n._prefault=o)},g6=(e,t,n,r)=>{let i=e._zod.def;R(i.innerType,t,r);let a=t.seen.get(e),o;a.ref=i.innerType;try{o=i.catchValue(void 0)}catch{y4(e,t,n,r,`Dynamic catch values are not supported in JSON Schema`);return}n.default=o},_6=(e,t,n,r)=>{let i=e._zod.def,a=i.in._zod.traits.has(`$ZodTransform`),o=t.io===`input`?a?i.out:i.in:i.out;R(o,t,r);let s=t.seen.get(e);s.ref=o},v6=(e,t,n,r)=>{let i=e._zod.def;R(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType,n.readOnly=!0},y6=(e,t,n,r)=>{let i=e._zod.def;R(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},b6=new WeakSet([Object.prototype,Error.prototype]);function x6(e,t,n){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,get(){let e=n(this);return Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0})}})}var S6=P(`ZodError`,(e,t)=>{bg.init(e,t),e.name=`ZodError`;let n=Object.getPrototypeOf(e);b6.has(n)||(b6.add(n),x6(n,`format`,e=>t=>Cg(e,t)),x6(n,`flatten`,e=>t=>Sg(e,t)),x6(n,`addIssue`,e=>t=>{e.issues.push(t),e.message=JSON.stringify(e.issues,lm,2)}),x6(n,`addIssues`,e=>t=>{e.issues.push(...t),e.message=JSON.stringify(e.issues,lm,2)}),Object.defineProperty(n,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},void 0,{Parent:Error}),C6=Tg(S6),w6=Eg(S6),T6=e_(S6),E6=n_(S6),eb=c_(S6),tb=l_(S6),nb=u_(S6),rb=d_(S6),ib=f_(S6),ab=p_(S6),ob=m_(S6),sb=h_(S6);function cb(){hg.memoizer||gg({memoizer:t4})}var B=P(`ZodType`,(e,t)=>(hg.localeError||gg({localeError:n4()}),I.init(e,t),e.def=t,e.type=t.type,e),{check(...e){let t=this.def;return this.clone(bm(t,{checks:[...t.checks??[],...e.map(e=>typeof e==`function`?{_zod:{check:e,def:{check:`custom`},onattach:[]}}:e)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,t){return nh(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.check(vx(e,t))},superRefine(e,t){return this.check(function(e,t){return g4(e,t)}(e,t))},overwrite(e){return this.check(h4(e))},optional(){return ox(this)},exactOptional(){return function(e){return new sx({type:`optional`,innerType:e})}(this)},nullable(){return lx(this)},nullish(){return ox(lx(this))},nonoptional(e){return function(e,t){return new fx({type:`nonoptional`,innerType:e,...M(t)})}(this,e)},array(){return H(this)},or(e){return x8([this,e])},and(e){return function(e,t){return new S8({type:`intersection`,left:e,right:t})}(this,e)},transform(e){return hx(this,function(e){return new ix({type:`transform`,transform:e})}(e))},default(e){return function(e,t){return new ux({type:`default`,innerType:e,get defaultValue(){return typeof t==`function`?t():Em(t)}})}(this,e)},prefault(e){return function(e,t){return new dx({type:`prefault`,innerType:e,get defaultValue(){return typeof t==`function`?t():Em(t)}})}(this,e)},catch(e){return function(e,t){return new px({type:`catch`,innerType:e,catchValue:typeof t==`function`?t:function(e){let t=()=>e;return t[cg]=!0,t}(t)})}(this,e)},pipe(e){return hx(this,e)},readonly(){return function(e){return new gx({type:`readonly`,innerType:e})}(this)},describe(e){let t=this.clone();return a4.add(t,{description:e}),t},meta(...e){if(e.length===0)return a4.get(this);let t=this.clone();return a4.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get"~standard"(){return tg(this,`~standard`,{...f0(this),jsonSchema:{input:r3(this,`input`),output:r3(this,`output`)}})},set"~standard"(e){eg(this,`~standard`,e)},parse:function e(t,n){return C6(this,t,n,{callee:e})},parseAsync:async function e(t,n){return await w6(this,t,n,{callee:e})},safeParse(e,t){return T6(this,e,t)},async safeParseAsync(e,t){return E6(this,e,t)},get spa(){return this?.safeParseAsync},set spa(e){eg(this,`spa`,e)},validate(e,t){return a_(this,e,t)},validateAsync(e,t){return s_(this,e,t)},encode:function e(t,n){return eb(this,t,n,{callee:e})},decode:function e(t,n){return tb(this,t,n,{callee:e})},encodeAsync:async function e(t,n){return await nb(this,t,n,{callee:e})},decodeAsync:async function e(t,n){return await rb(this,t,n,{callee:e})},safeEncode(e,t){return ib(this,e,t)},safeDecode(e,t){return ab(this,e,t)},async safeEncodeAsync(e,t){return ob(this,e,t)},async safeDecodeAsync(e,t){return sb(this,e,t)},toJSONSchema(e){return n3(this,{})(e)},get description(){return a4.get(this)?.description},get _def(){return this._zod.def}}),lb=P(`_ZodString`,(e,t)=>{p0.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>y3(e,t,n,r)},ng({format:e=>h3(e).format??null,minLength:e=>h3(e).minimum??null,maxLength:e=>h3(e).maximum??null},{regex(...e){return this.check(function(e,t){return new t0({check:`string_format`,format:`regex`,...M(t),pattern:e})}(...e))},includes(...e){return this.check(function(e,t){return new i0({check:`string_format`,format:`includes`,...M(t),includes:e})}(...e))},startsWith(...e){return this.check(function(e,t){return new a0({check:`string_format`,format:`starts_with`,...M(t),prefix:e})}(...e))},endsWith(...e){return this.check(function(e,t){return new o0({check:`string_format`,format:`ends_with`,...M(t),suffix:e})}(...e))},min(...e){return this.check(p4(...e))},max(...e){return this.check(f4(...e))},length(...e){return this.check(m4(...e))},nonempty(...e){return this.check(p4(1,...e))},lowercase(e){return this.check(function(e){return new n0({check:`string_format`,format:`lowercase`,...M(e)})}(e))},uppercase(e){return this.check(function(e){return new r0({check:`string_format`,format:`uppercase`,...M(e)})}(e))},trim(){return this.check(h4(e=>e.trim()))},normalize(...e){return this.check(function(e){return h4(t=>t.normalize(e))}(...e))},toLowerCase(){return this.check(h4(e=>e.toLowerCase()))},toUpperCase(){return this.check(h4(e=>e.toUpperCase()))},slugify(){return this.check(h4(e=>e.toLowerCase().trim().replace(/[^\w\s-]/g,``).replace(/[\s_-]+/g,`-`).replace(/^-+|-+$/g,``)))}})),ub=P(`ZodString`,(e,t)=>{p0.init(e,t),lb.init(e,t)},{email(e){return this.check(function(e,t){return new e({type:`string`,format:`email`,check:`string_format`,abort:!1,...M(t)})}(gb,e))},url(e){return this.check(function(e,t){return new e({type:`string`,format:`url`,check:`string_format`,abort:!1,...M(t)})}(yb,e))},jwt(e){return this.check(function(e,t){return new e({type:`string`,format:`jwt`,check:`string_format`,abort:!1,...M(t)})}(s8,e))},emoji(e){return this.check(function(e,t){return new e({type:`string`,format:`emoji`,check:`string_format`,abort:!1,...M(t)})}(bb,e))},guid(e){return this.check(function(e,t){return new e({type:`string`,format:`guid`,check:`string_format`,abort:!1,...M(t)})}(_b,e))},uuid(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,...M(t)})}(vb,e))},uuidv4(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v4`,...M(t)})}(vb,e))},uuidv6(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v6`,...M(t)})}(vb,e))},uuidv7(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v7`,...M(t)})}(vb,e))},nanoid(e){return this.check(function(e,t){return new e({type:`string`,format:`nanoid`,check:`string_format`,abort:!1,...M(t)})}(xb,e))},cuid(e){return this.check(function(e,t){return new e({type:`string`,format:`cuid`,check:`string_format`,abort:!1,...M(t)})}(Sb,e))},cuid2(e){return this.check(function(e,t){return new e({type:`string`,format:`cuid2`,check:`string_format`,abort:!1,...M(t)})}(Cb,e))},ulid(e){return this.check(function(e,t){return new e({type:`string`,format:`ulid`,check:`string_format`,abort:!1,...M(t)})}(wb,e))},base64(e){return this.check(function(e,t){return new e({type:`string`,format:`base64`,check:`string_format`,abort:!1,...M(t)})}(i8,e))},base64url(e){return this.check(function(e,t){return new e({type:`string`,format:`base64url`,check:`string_format`,abort:!1,...M(t)})}(a8,e))},xid(e){return this.check(function(e,t){return new e({type:`string`,format:`xid`,check:`string_format`,abort:!1,...M(t)})}(Tb,e))},ksuid(e){return this.check(function(e,t){return new e({type:`string`,format:`ksuid`,check:`string_format`,abort:!1,...M(t)})}(Eb,e))},ipv4(e){return this.check(function(e,t){return new e({type:`string`,format:`ipv4`,check:`string_format`,abort:!1,...M(t)})}(e8,e))},ipv6(e){return this.check(function(e,t){return new e({type:`string`,format:`ipv6`,check:`string_format`,abort:!1,...M(t)})}(t8,e))},cidrv4(e){return this.check(function(e,t){return new e({type:`string`,format:`cidrv4`,check:`string_format`,abort:!1,...M(t)})}(n8,e))},cidrv6(e){return this.check(function(e,t){return new e({type:`string`,format:`cidrv6`,check:`string_format`,abort:!1,...M(t)})}(r8,e))},e164(e){return this.check(function(e,t){return new e({type:`string`,format:`e164`,check:`string_format`,abort:!1,...M(t)})}(o8,e))},datetime(e){return this.check(function(e,t){return new e({type:`string`,format:`datetime`,check:`string_format`,offset:!1,local:!1,precision:null,...M(t)})}(fb,e))},date(e){return this.check(function(e,t){return new e({type:`string`,format:`date`,check:`string_format`,...M(t)})}(pb,e))},time(e){return this.check(function(e,t){return new e({type:`string`,format:`time`,check:`string_format`,precision:null,...M(t)})}(mb,e))},duration(e){return this.check(function(e,t){return new e({type:`string`,format:`duration`,check:`string_format`,...M(t)})}(hb,e))}});function db(e){return function(e,t){return new e(o4({type:`string`,...M(t)}))}(ub,e)}var V=P(`ZodStringFormat`,(e,t)=>{L.init(e,t),lb.init(e,t)}),fb=P(`ZodISODateTime`,(e,t)=>{av.init(e,t),V.init(e,t)}),pb=P(`ZodISODate`,(e,t)=>{ov.init(e,t),V.init(e,t)}),mb=P(`ZodISOTime`,(e,t)=>{sv.init(e,t),V.init(e,t)}),hb=P(`ZodISODuration`,(e,t)=>{cv.init(e,t),V.init(e,t)}),gb=P(`ZodEmail`,(e,t)=>{g0.init(e,t),V.init(e,t)}),_b=P(`ZodGUID`,(e,t)=>{m0.init(e,t),V.init(e,t)}),vb=P(`ZodUUID`,(e,t)=>{h0.init(e,t),V.init(e,t)}),yb=P(`ZodURL`,(e,t)=>{w0.init(e,t),V.init(e,t)}),bb=P(`ZodEmoji`,(e,t)=>{T0.init(e,t),V.init(e,t)}),xb=P(`ZodNanoID`,(e,t)=>{E0.init(e,t),V.init(e,t)}),Sb=P(`ZodCUID`,(e,t)=>{ev.init(e,t),V.init(e,t)}),Cb=P(`ZodCUID2`,(e,t)=>{tv.init(e,t),V.init(e,t)}),wb=P(`ZodULID`,(e,t)=>{nv.init(e,t),V.init(e,t)}),Tb=P(`ZodXID`,(e,t)=>{rv.init(e,t),V.init(e,t)}),Eb=P(`ZodKSUID`,(e,t)=>{iv.init(e,t),V.init(e,t)}),e8=P(`ZodIPv4`,(e,t)=>{lv.init(e,t),V.init(e,t)}),t8=P(`ZodIPv6`,(e,t)=>{fv.init(e,t),V.init(e,t)}),n8=P(`ZodCIDRv4`,(e,t)=>{pv.init(e,t),V.init(e,t)}),r8=P(`ZodCIDRv6`,(e,t)=>{hv.init(e,t),V.init(e,t)}),i8=P(`ZodBase64`,(e,t)=>{vv.init(e,t),V.init(e,t)}),a8=P(`ZodBase64URL`,(e,t)=>{xv.init(e,t),V.init(e,t)}),o8=P(`ZodE164`,(e,t)=>{Sv.init(e,t),V.init(e,t)}),s8=P(`ZodJWT`,(e,t)=>{wv.init(e,t),V.init(e,t)}),c8=P(`ZodNumber`,(e,t)=>{Tv.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>b3(e,t,n,r),e.isFinite=!0},ng({minValue:e=>{let{minimum:t,exclusiveMinimum:n}=h3(e);return Math.max(t??-1/0,n??-1/0)},maxValue:e=>{let{maximum:t,exclusiveMaximum:n}=h3(e);return Math.min(t??1/0,n??1/0)},isInt:e=>{let{isInt:t,multipleOf:n}=h3(e);return!!t||!!n?.some(Number.isSafeInteger)},format:e=>h3(e).format??null},{gt(e,t){return this.check(l4(e,t))},gte(e,t){return this.check(u4(e,t))},min(e,t){return this.check(u4(e,t))},lt(e,t){return this.check(s4(e,t))},lte(e,t){return this.check(c4(e,t))},max(e,t){return this.check(c4(e,t))},int(e){return this.check(d8(e))},safe(e){return this.check(d8(e))},positive(e){return this.check(l4(0,e))},nonnegative(e){return this.check(u4(0,e))},negative(e){return this.check(s4(0,e))},nonpositive(e){return this.check(c4(0,e))},multipleOf(e,t){return this.check(d4(e,t))},step(e,t){return this.check(d4(e,t))},finite(){return this}}));function l8(e){return function(e,t){return new e(o4({type:`number`,checks:[],...M(t)}))}(c8,e)}var u8=P(`ZodNumberFormat`,(e,t)=>{Ev.init(e,t),c8.init(e,t)});function d8(e){return function(e,t){return new e({type:`number`,check:`number_format`,abort:!1,format:`safeint`,...M(t)})}(u8,e)}var f8=P(`ZodBoolean`,(e,t)=>{ey.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>x3(e,t,n,r)});function p8(e){return function(e,t){return new e({type:`boolean`,...M(t)})}(f8,e)}var m8=P(`ZodUnknown`,(e,t)=>{ty.init(e,t),B.init(e,t),e._zod.processJSONSchema=(e,t,n)=>void 0});function h8(){return function(e){return new e({type:`unknown`})}(m8)}var g8=P(`ZodNever`,(e,t)=>{ny.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>S3(e,t,n,r)});function _8(e){return function(e,t){return new e({type:`never`,...M(t)})}(g8,e)}var v8=P(`ZodArray`,(e,t)=>{cb(),oy.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>e6(e,t,n,r),e.element=t.element},{min(e,t){return this.check(p4(e,t))},nonempty(e){return this.check(p4(1,e))},max(e,t){return this.check(f4(e,t))},length(e,t){return this.check(m4(e,t))},unwrap(){return this.element}});function H(e,t){return function(e,t,n){return new e({type:`array`,element:t,...M(n)})}(v8,e,t)}var y8=P(`ZodObject`,(e,t)=>{cb(),fy.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>n6(e,t,n,r),sg(e,`shape`,e=>e._zod.def.shape,!1)},{keyof(){return U(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(bm(this._zod.def,{catchall:e}))},passthrough(){return this.clone(bm(this._zod.def,{catchall:h8()}))},loose(){return this.clone(bm(this._zod.def,{catchall:h8()}))},strict(){return this.clone(bm(this._zod.def,{catchall:_8()}))},strip(){return this.clone(bm(this._zod.def,{catchall:void 0}))},extend(e){return lh(this,e)},safeExtend(e){return function(e,t){if(!Tm(t))throw Error(`Invalid input to safeExtend: expected a plain object`);return nh(e,bm(e._zod.def,{shape:uh(e,t)}))}(this,e)},merge(e){return dh(this,e)},pick(e){return oh(this,e)},omit(e){return ch(this,e)},partial(...e){return fh(ax,this,e[0])},exactPartial(...e){return fh(sx,this,e[0],`exactPartial`)},required(...e){return ph(fx,this,e[0])}}),b8=P(`ZodUnion`,(e,t)=>{my.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>r6(e,t,n,r),e.options=t.options});function x8(e,t){return new b8({type:`union`,options:e,...M(t)})}var S8=P(`ZodIntersection`,(e,t)=>{hy.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>i6(e,t,n,r)}),C8=P(`ZodTuple`,(e,t)=>{cb(),vy.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>a6(e,t,n,r)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){let e=this._zod.def;if(e.checks?.length)throw Error(`.partial() cannot be used on tuple schemas containing refinements`);return this.clone({...e,items:e.items.map(e=>new ax({type:`optional`,innerType:e}))})}});function w8(e,t,n){let r=t instanceof I;return new C8({type:`tuple`,items:e,rest:r?t:null,...M(r?n:t)})}var T8=P(`ZodRecord`,(e,t)=>{cb(),Sy.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>l6(e,t,n,r),e.keyType=t.keyType,e.valueType=t.valueType});function E8(e,t,n){return!t||!t._zod?new T8({type:`record`,keyType:db(),valueType:e,...M(t)}):new T8({type:`record`,keyType:e,valueType:t,...M(n)})}function ex(e,t,n){return new T8({type:`record`,keyType:e,valueType:t,...M(n),partial:!0})}var tx=P(`ZodEnum`,(e,t)=>{Cy.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>C3(e,t,n,r),e.enum=t.entries,e.options=[...e._zod.values];let n=new Set(Object.keys(t.entries));e.extract=(e,r)=>{let i={};for(let r of e)if(n.has(r))i[r]=t.entries[r];else throw Error(`Key ${r} not found in enum`);return new tx({...t,checks:[],...M(r),entries:i})},e.exclude=(e,r)=>{let i={...t.entries};for(let t of e)if(n.has(t))delete i[t];else throw Error(`Key ${t} not found in enum`);return new tx({...t,checks:[],...M(r),entries:i})}});function U(e,t){return new tx({type:`enum`,entries:Array.isArray(e)?Object.fromEntries(e.map(e=>[e,e])):e,...M(t)})}var nx=P(`ZodLiteral`,(e,t)=>{wy.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>w3(e,t,n,r),e.values=new Set(t.values),Object.defineProperty(e,"value",{get(){if(t.values.length>1)throw Error("This schema contains multiple valid literal values. Use `.values` instead.");return t.values[0]}})});function rx(e,t){return new nx({type:`literal`,values:Array.isArray(e)?e:[e],...M(t)})}var ix=P(`ZodTransform`,(e,t)=>{cb(),Ty.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>E3(e,t,n,r),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new mg(e.constructor.name);n.addIssue=r=>{if(typeof r==`string`)n.issues.push(Th(r,n.value,t));else{let t=r;t.fatal&&(t.continue=!1),t.code??=`custom`,`input`in t||(t.input=n.value),t.inst??=e,n.issues.push(Th(t))}};let i=t.transform(n.value,n);return i instanceof Promise?i.then(e=>(n.value=e,n)):(n.value=i,n)}}),ax=P(`ZodOptional`,(e,t)=>{e2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>y6(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function ox(e){return new ax({type:`optional`,innerType:e})}var sx=P(`ZodExactOptional`,(e,t)=>{t2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>y6(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),cx=P(`ZodNullable`,(e,t)=>{n2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>u6(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function lx(e){return new cx({type:`nullable`,innerType:e})}var ux=P(`ZodDefault`,(e,t)=>{r2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>m6(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap}),dx=P(`ZodPrefault`,(e,t)=>{a2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>h6(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),fx=P(`ZodNonOptional`,(e,t)=>{o2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>d6(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),px=P(`ZodCatch`,(e,t)=>{l2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>g6(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap}),mx=P(`ZodPipe`,(e,t)=>{u2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>_6(e,t,n,r),e.in=t.in,e.out=t.out});function hx(e,t){return new mx({type:`pipe`,in:e,out:t})}var gx=P(`ZodReadonly`,(e,t)=>{f2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>v6(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),_x=P(`ZodCustom`,(e,t)=>{m2.init(e,t),B.init(e,t),e._zod.processJSONSchema=(t,n,r)=>T3(e,t,n,r)});function vx(e,t={}){return function(e,t,n){return new e({type:`custom`,check:`custom`,fn:t,...M(n)})}(_x,e,t)}var W=function(e,t){return new y8({type:`object`,shape:e,catchall:_8(),...M(t)})},G=db().min(1),K=db().min(1),yx=w8([l8(),l8()]),q=l8(),J=l8().int(),bx=W({start:W({food:q,oxygen:q,battery:q,hope:q,discontent:q,zeal:q,fanEfficiency:q}),oxygen:W({perPerson:q,fanOutputAtFull:q,fanPower:q,capBase:q,capPerSlot:q,stuffyDistance:q,stuffyStress:q,zeroStress:q,zeroDeathAfterDays:q}),food:W({perPerson:q,spoilageWithoutGranary:q,zeroDeathAfterDays:q,hungryHealth:q,hungryStress:q,elderGiveUpShare:q}),power:W({lightingPerFourResidents:q,darkHope:q}),fan:W({decayPerDay:q,repairPerWorker:q,workshopRepairMult:q}),production:W({mushroomFood:q,bikePower:q,specialtyMult:q,overtimeMult:q,overtimeStress:q,overtimeDiscontent:q,overtimeNoDiscontentZeal:q,accidentBase:q,accidentHealth:q,radioHope:q,militiaTheftMult:q}),beds:W({medium:q,large:q,tunnelSleepStress:q}),labor:W({digCrew:q,hardRockFastCrew:q,buildCrew:q,reinforceCrew:q}),rock:W({looseCollapse:q,collapseDisabledDays:J,hiddenBlueprintReveals:q,weights:W({loess:q,hard:q,seep:q,loose:q})}),opening:W({stance:yx,inner:yx,traitsPerResident:yx}),bars:W({divertPer10Zeal:q,divertedPointsPerInnerStep:q,lowZealDrift:q,highZealPush:q,outburstZealDrop:q,outburstDiscontentPerStep:q}),stress:W({breakdownAt:q,afterBreakdown:q,nightTalkRelief:q,restRelief:q}),health:W({start:q,sickRest:q,clinicHeal:q,deathAt:q,sickChance:q,dampSick:q,sickHealth:q,recoverAt:q}),breakdown:W({slackDays:J,sickHealth:q,hoardFood:q,posterDiscontent:q,riotDiscontent:q,standUpHope:q,highInnerStandUpMult:q,lowInnerRiotLeaveMult:q}),death:W({hope:q,relationStress:q}),hope:W({zeroGiveUpPerDay:q,giveUpSlackDays:J}),study:W({productionMult:q,zeal:q,studyRoomZeal:q}),council:W({days:H(J),offer:J,linkedRoomMissingFactor:q,fixed:H(W({day:J,decisions:H(G)})),weights:E8(db(),q)}),modifiers:W({topWorkersDivisor:q}),sortie:W({maxPeople:J,food:yx,fanEfficiency:q,deathChance:q,redrawDiscontent:q}),model:W({fallHope:q,fallZeal:q}),director:W({popDropWindow:J,popDropMin:J,hoardingTheftMult:q,hoardingDays:J}),arrivals:W({days:H(J),min:J,max:J,refuseHope:q,cap:J,sickHealth:q}),diary:W({recentLossDays:J}),build:W({guaranteeScarceUntilBuilt:p8(),maxPerType:J,offer:J,scarceDays:q,scarceBar:q}),disaster:W({day:J,forecastDay:J,sealDays:J,sortieFood:J,sortieDeathChance:q,sealEarlyHope:q,gatherDeepMult:q,gatherDeepStress:q,stopWorkshopsFanShare:q,oxygenPerDeath:J,openerHealth:q,openerDeathChance:q}),endings:W({redFlagHope:q,noTruthGap:q})}),xx={stress:q.optional(),health:q.optional(),inner:q.optional(),stance:q.optional()},Sx=W({id:G,days:J.optional(),startIn:J.optional(),production:W({rooms:x8([H(G),rx(`all`)]),mult:q,who:U([`all`,`topWorkers`]).optional()}).optional(),consumption:W({resource:U([`food`,`oxygen`]),mult:q}).optional(),ration:U([`equal`,`workpoints`]).optional(),eldersGiveUp:rx(!0).optional(),dailyBars:W({hope:q.optional(),discontent:q.optional(),zeal:q.optional()}).optional(),dailyStress:W({who:U([`all`,`elders`,`children`,`topWorkers`,`model`]),delta:q}).optional(),digMult:q.optional(),collapseRisk:q.optional(),accidentRisk:q.optional(),sickness:W({who:U([`all`,`children`]),add:q}).optional(),bedMult:q.optional(),laborMult:q.optional(),reserveWorkers:q.optional(),gapPush:q.optional(),theftMult:q.optional(),restMult:q.optional(),spoilageMult:q.optional(),nightTalkEvery:q.optional(),foodLock:q.optional(),unlock:U([`sortie`,`lottery`]).optional()}),Cx=W({hope:q.optional(),discontent:q.optional(),zeal:q.optional(),setDiscontent:q.optional(),food:q.optional(),oxygen:q.optional(),lockFood:q.optional(),target:W({...xx,mark:U([`criticized`,`model`,`confined`]).optional(),leaves:p8().optional(),breakRelations:p8().optional()}).optional(),all:W(xx).optional(),setFlag:G.optional(),addModifier:Sx.optional(),followUp:W({event:G,inDays:J}).optional()}),wx=U([`small`,`medium`,`large`]),Tx=U([`loess`,`hard`,`seep`,`loose`,`cave`,`oldShelter`]),Ex=W({id:G,nameKey:K,slots:H(W({id:G,layer:J,size:wx,fixedRoom:G.optional(),note:db().optional()})).min(1),tunnels:H(W({id:G,a:G,b:G})),startOpenTunnels:H(G),fanSlot:G,entranceSlot:G}),e5=W({id:G,nameKey:K,buildable:p8(),sizes:H(wx).min(1),rocks:H(Tx).optional(),workers:W({small:J,medium:J,large:J}),produces:U([`food`,`power`,`repair`,`zeal`,`hope`,`heal`,`storage`,`patrol`,`beds`]).optional(),power:q.optional(),specialty:db().optional(),tags:H(db())}),t5=W({id:G,titleKey:K,bodyKey:K,category:U([`distribution`,`labor`,`thought`,`discipline`,`survival`]),tags:H(U([`food`,`oxygen`,`power`,`discontent`,`hope`,`zeal`,`beds`])),exclusiveWith:G.optional(),linkedRooms:H(G),needsTarget:rx(`resident`).optional(),effects:H(Cx)}),n5=W({id:G,rooms:w8([G,G]),nameKey:K,modifier:Sx}),r5=H(W({id:G,status:U([`pending`,`approved`]),category:db().min(1),negative:p8().optional(),big:p8().optional(),when:W({day:yx.optional(),rooms:H(G).optional(),decisions:H(G).optional(),flags:H(G).optional(),notFlags:H(G).optional(),traitsAny:H(G).optional(),who:W({age:H(U([`elder`,`adult`,`child`])).min(1).optional(),hasKinChild:p8().optional()}).optional(),minPopulation:J.optional(),bars:ex(U([`hope`,`discontent`,`zeal`]),yx).optional(),resources:ex(U([`food`,`oxygen`]),yx).optional()}),force:W({day:J,unlessFlag:G.optional()}).optional(),weight:q.nonnegative(),titleKey:K,textKey:K,options:H(W({labelKey:K,effects:H(Cx)})).min(1)})),i5=W({id:G,nameKey:K,outfitKey:K,age:U([`elder`,`adult`,`child`]),origins:H(U([`worker`,`peasant`,`cadre`,`tech`,`other`])),specialties:H(db())}),a5=W({id:G,nameKey:K,breakdownWeights:ex(U([`slack`,`sick`,`hoard`,`poster`,`leave`,`riot`,`standUp`]),q)}),o5=W({elder:H(K),adult:H(K),child:H(K)}),s5=W({id:G,forecastEventKey:K,stages:H(W({textKey:K,options:H(W({labelKey:K,resolve:db().min(1),needsTarget:p8().optional()})).min(1)})).min(1).max(3)}),c5=W({id:U([`redFlag`,`noTruth`,`recall`,`lastBlackboard`,`sisterWell`,`radioSilent`,`survivors`]),titleKey:K,cardKey:K}),l5=W({templates:H(W({id:G,textKey:K,when:W({stress:yx.optional(),inner:yx.optional(),hungry:p8().optional(),tunnelSleep:p8().optional(),recentLoss:p8().optional()})}))}),u5=E8(db(),db()),d5=`【占位】`,f5=/^data\/map-[^/]+\.yaml$/,p5=/^data\/events\/[^/]+\.yaml$/,m5={balance:[`data/balance.yaml`,bx],rooms:[`data/rooms.yaml`,e5.array()],decisions:[`data/decisions.yaml`,t5.array()],combos:[`data/combos.yaml`,n5.array()],archetypes:[`data/archetypes.yaml`,i5.array()],traits:[`data/traits.yaml`,a5.array()],names:[`data/names.yaml`,o5],disasters:[`data/disasters.yaml`,s5.array()],endings:[`data/endings.yaml`,c5.array()],diary:[`data/diary.yaml`,l5],zh:[`i18n/zh.yaml`,u5],en:[`i18n/en.yaml`,u5]};function h5(e){let t=[];function n(n,r){let i=e[n],a;if(i===void 0){t.push(`missing ${n}`);return}try{a=om.parse(i)}catch(e){t.push(`${n}: YAML: ${e instanceof Error?e.message:String(e)}`);return}let o=r.safeParse(a);if(o.success)return o.data;for(let e of o.error.issues){let r=e.path.map(String).join(`.`);t.push(`${n}: ${r===``?``:`${r}: `}${e.message}`)}}let r=new Set(Object.values(m5).map(([e])=>e));for(let n of Object.keys(e))r.has(n)||f5.test(n)||p5.test(n)||t.push(`${n}: unknown content file`);let i=n(...m5.balance),a=n(...m5.rooms),o=n(...m5.decisions),s=n(...m5.combos),c=n(...m5.archetypes),l=n(...m5.traits),u=n(...m5.names),d=n(...m5.disasters),f=n(...m5.endings),p=n(...m5.diary),m=n(...m5.zh),h=n(...m5.en),g=Object.keys(e).filter(e=>f5.test(e)).sort();g.length===0&&t.push(`missing data/map-*.yaml (exactly one map file is required)`),g.length>1&&t.push(`only one map file is allowed, found: ${g.join(`, `)}`);let _=g.length===1?n(g[0],Ex):void 0,v=[],y=new Map;for(let t of Object.keys(e).filter(e=>p5.test(e)).sort())for(let e of n(t,r5)??[])v.push(e),y.set(e,t);if(t.length>0||!i||!_||!a||!o||!s||!c||!l||!u||!d||!f||!p||!m||!h)return{ok:!1,errors:t};let b=(e,n)=>{let r=new Set;for(let i of n)r.has(i)&&t.push(`${e}: duplicate id "${i}"`),r.add(i)};b(`data/rooms.yaml`,a.map(e=>e.id)),b(`data/decisions.yaml`,o.map(e=>e.id)),b(`data/combos.yaml`,s.map(e=>e.id)),b(`data/archetypes.yaml`,c.map(e=>e.id)),b(`data/traits.yaml`,l.map(e=>e.id)),b(`data/events/*.yaml`,v.map(e=>e.id)),b(`data/disasters.yaml`,d.map(e=>e.id)),b(`data/endings.yaml`,f.map(e=>e.id)),b(`data/diary.yaml`,p.templates.map(e=>e.id)),p.templates.some(e=>Object.keys(e.when).length===0)||t.push(`data/diary.yaml: needs a catch-all template (when: {}) so every resident has a line`);let x=g[0];b(`${x} slots`,_.slots.map(e=>e.id)),b(`${x} tunnels`,_.tunnels.map(e=>e.id));let S=new Set(a.map(e=>e.id)),C=new Set(o.map(e=>e.id)),ee=new Set(l.map(e=>e.id)),te=new Set(v.map(e=>e.id)),ne=new Set(_.slots.map(e=>e.id)),re=new Set(_.tunnels.map(e=>e.id)),w=(e,n,r,i)=>{i.has(r)||t.push(`${e}: unknown ${n} "${r}"`)},ie=(e,t)=>{if(Array.isArray(t))for(let n of t)w(e,`room`,n,S)},ae=(e,t)=>{for(let n of t)n.followUp&&w(e,`follow-up event`,n.followUp.event,te),ie(e,n.addModifier?.production?.rooms)};for(let e of _.slots)e.fixedRoom!==void 0&&w(`${x}: slot ${e.id}`,`room`,e.fixedRoom,S);for(let e of _.tunnels)w(`${x}: tunnel ${e.id}`,`slot`,e.a,ne),w(`${x}: tunnel ${e.id}`,`slot`,e.b,ne);for(let e of _.startOpenTunnels)w(`${x}: startOpenTunnels`,`tunnel`,e,re);w(`${x}: fanSlot`,`slot`,_.fanSlot,ne),w(`${x}: entranceSlot`,`slot`,_.entranceSlot,ne);for(let e of o){let t=`data/decisions.yaml: decision ${e.id}`;for(let n of e.linkedRooms)w(t,`room`,n,S);e.exclusiveWith!==void 0&&w(t,`decision`,e.exclusiveWith,C),ae(t,e.effects)}for(let e of i.council.fixed)for(let t of e.decisions)w(`data/balance.yaml: council.fixed day ${e.day}`,`decision`,t,C);for(let e of Object.keys(i.council.weights))w(`data/balance.yaml: council.weights`,`decision`,e,C);let oe=new Set(c.flatMap(e=>e.specialties));for(let e of a)e.specialty!==void 0&&w(`data/rooms.yaml: room ${e.id}`,`specialty`,e.specialty,oe);for(let e of s){let t=`data/combos.yaml: combo ${e.id}`;for(let n of e.rooms)w(t,`room`,n,S);ie(t,e.modifier.production?.rooms)}for(let e of v){let t=`${y.get(e)}: event ${e.id}`;for(let n of e.when.rooms??[])w(t,`room`,n,S);for(let n of e.when.decisions??[])w(t,`decision`,n,C);for(let n of e.when.traitsAny??[])w(t,`trait`,n,ee);for(let n of e.options)ae(t,n.effects)}let se=new Set(ct);for(let e of d)e.stages.forEach((t,n)=>{for(let r of t.options)w(`data/disasters.yaml: disaster ${e.id} stage ${n}`,`resolve`,r.resolve,se)});let ce=new Map,T=(e,t)=>{if(Array.isArray(t))for(let n of t)T(e,n);else if(typeof t==`object`&&t)for(let[n,r]of Object.entries(t))n.endsWith(`Key`)&&typeof r==`string`?ce.has(r)||ce.set(r,e):T(e,r)};T(x,_),T(`data/rooms.yaml`,a),T(`data/decisions.yaml`,o),T(`data/combos.yaml`,s),T(`data/archetypes.yaml`,c),T(`data/traits.yaml`,l),T(`data/disasters.yaml`,d),T(`data/endings.yaml`,f),T(`data/diary.yaml`,p);for(let e of v)T(y.get(e)??`data/events`,e);for(let e of[...u.elder,...u.adult,...u.child])ce.has(e)||ce.set(e,`data/names.yaml`);for(let[e,n]of ce)e in m||t.push(`i18n/zh.yaml: missing key "${e}" (used by ${n})`),e in h||t.push(`i18n/en.yaml: missing key "${e}" (used by ${n})`);for(let e of Object.keys(m))!(e in h)&&!ce.has(e)&&t.push(`i18n/en.yaml: missing key "${e}" (present in zh)`);for(let e of Object.keys(h))!(e in m)&&!ce.has(e)&&t.push(`i18n/zh.yaml: missing key "${e}" (present in en)`);for(let e of v)if(e.status===`approved`)for(let n of[e.titleKey,e.textKey,...e.options.map(e=>e.labelKey)])m[n]?.startsWith(d5)&&t.push(`${y.get(e)}: event ${e.id} is approved but zh "${n}" still starts with ${d5}`);return t.length>0?{ok:!1,errors:t}:{ok:!0,content:{balance:i,map:_,rooms:a,decisions:o,combos:s,archetypes:c,traits:l,names:u,events:v,disasters:d,endings:f,diary:p,i18n:{zh:m,en:h},hash:function(e){return Cn(bn(e))}(e)}}}function g5(e,t){let n={};for(let r of Object.keys(e).sort()){let i=e[r];if(!r.startsWith(t))throw Error(`content module ${r} is not under ${t}`);if(typeof i!=`string`)throw Error(`content module ${r} was not loaded as raw text`);n[r.slice(t.length)]=i}return n}var _5=Object.assign({"../content/data/archetypes.yaml":`# 12 resident archetypes from docs/02 人物与着装.
- { id: oldSecretary, nameKey: archetype.oldSecretary.name, outfitKey: archetype.oldSecretary.outfit, age: elder, origins: [cadre, peasant], specialties: [clerk, broadcast] }
- { id: militiaLeader, nameKey: archetype.militiaLeader.name, outfitKey: archetype.militiaLeader.outfit, age: adult, origins: [peasant, worker], specialties: [labor] }
- { id: announcer, nameKey: archetype.announcer.name, outfitKey: archetype.announcer.outfit, age: adult, origins: [worker, other], specialties: [broadcast] }
- { id: barefootDoctor, nameKey: archetype.barefootDoctor.name, outfitKey: archetype.barefootDoctor.outfit, age: adult, origins: [peasant, other], specialties: [medic] }
- { id: masterWorker, nameKey: archetype.masterWorker.name, outfitKey: archetype.masterWorker.outfit, age: adult, origins: [worker], specialties: [mechanic, labor] }
- { id: technician, nameKey: archetype.technician.name, outfitKey: archetype.technician.outfit, age: adult, origins: [tech, other], specialties: [mechanic] }
- { id: educatedYouth, nameKey: archetype.educatedYouth.name, outfitKey: archetype.educatedYouth.outfit, age: adult, origins: [worker, cadre, other], specialties: [labor] }
- { id: cook, nameKey: archetype.cook.name, outfitKey: archetype.cook.outfit, age: adult, origins: [worker, peasant], specialties: [planting] }
- { id: storekeeper, nameKey: archetype.storekeeper.name, outfitKey: archetype.storekeeper.outfit, age: adult, origins: [cadre, worker], specialties: [clerk] }
- { id: grandma, nameKey: archetype.grandma.name, outfitKey: archetype.grandma.outfit, age: elder, origins: [peasant, worker], specialties: [] }
- { id: oldFarmer, nameKey: archetype.oldFarmer.name, outfitKey: archetype.oldFarmer.outfit, age: elder, origins: [peasant], specialties: [planting] }
- { id: redGuardChild, nameKey: archetype.redGuardChild.name, outfitKey: archetype.redGuardChild.outfit, age: child, origins: [worker, peasant, cadre, other], specialties: [] }
`,"../content/data/balance.yaml":`start: { food: 60, oxygen: 20, battery: 12, hope: 60, discontent: 20, zeal: 40, fanEfficiency: 100 }
oxygen: { perPerson: 1, fanOutputAtFull: 12, fanPower: 3, capBase: 20, capPerSlot: 4, stuffyDistance: 2, stuffyStress: 6,
          zeroStress: 20, zeroDeathAfterDays: 2 }
food: { perPerson: 1, spoilageWithoutGranary: 0.02, zeroDeathAfterDays: 3, hungryHealth: -10, hungryStress: 5, elderGiveUpShare: 0.5 }
power: { lightingPerFourResidents: 1, darkHope: -1 }
fan: { decayPerDay: 5, repairPerWorker: 8, workshopRepairMult: 1.5 }
production: { mushroomFood: 4, bikePower: 2, specialtyMult: 1.5, overtimeMult: 1.4, overtimeStress: 10, overtimeDiscontent: 1,
              overtimeNoDiscontentZeal: 60, accidentBase: 0.02, accidentHealth: -30,
              radioHope: 1, militiaTheftMult: 0.5 }
beds: { medium: 4, large: 6, tunnelSleepStress: 8 }
labor: { digCrew: 2, hardRockFastCrew: 4, buildCrew: 2, reinforceCrew: 2 }
rock: { looseCollapse: 0.03, collapseDisabledDays: 2, hiddenBlueprintReveals: 3, weights: { loess: 5, hard: 2, seep: 2, loose: 2 } }
opening: { stance: [0, 1], inner: [-1, 1], traitsPerResident: [1, 2] }
bars: { divertPer10Zeal: 0.05, divertedPointsPerInnerStep: 5, lowZealDrift: 40, highZealPush: 60,
        outburstZealDrop: 15, outburstDiscontentPerStep: 3 }
stress: { breakdownAt: 100, afterBreakdown: 40, nightTalkRelief: 10, restRelief: 15 }
health: { start: 80, sickRest: 10, clinicHeal: 20, deathAt: 0, sickChance: 0.02, dampSick: 0.05, sickHealth: -20, recoverAt: 60 }
breakdown: { slackDays: 2, sickHealth: -30, hoardFood: 3, posterDiscontent: 8, riotDiscontent: 15, standUpHope: 5,
             highInnerStandUpMult: 3, lowInnerRiotLeaveMult: 2 }
death: { hope: -10, relationStress: 25 }
hope: { zeroGiveUpPerDay: 1, giveUpSlackDays: 2 }
study: { productionMult: 0.9, zeal: 3, studyRoomZeal: 2 }
council: { days: [3, 6, 9, 12, 15, 18, 21, 24, 27], offer: 3, linkedRoomMissingFactor: 0.5,
          fixed: [{ day: 3, decisions: [potluck, workpoints] }],
          weights: { potluck: 1, workpoints: 1, elderGiveUp: 1, bitterMeal: 1, bigBattle: 1, threeShifts: 1, dailyReading: 1,
                     model: 1, posterBoard: 1, patrol: 1, denunciation: 1, strikeTeam: 1, lottery: 1, digDeep: 1,
                     famineReserve: 1 } }
arrivals: { days: [6, 12, 18], min: 2, max: 3, refuseHope: -8, cap: 16, sickHealth: 40 }
diary: { recentLossDays: 3 }
build: { guaranteeScarceUntilBuilt: true, maxPerType: 2, offer: 3, scarceDays: 3, scarceBar: 30 }
disaster: { day: 30, forecastDay: 21, sealDays: 3, sortieFood: 8, sortieDeathChance: 0.3, sealEarlyHope: -5,
            gatherDeepMult: 0.7, gatherDeepStress: 20, stopWorkshopsFanShare: 0.5, oxygenPerDeath: 3, openerHealth: -40,
            openerDeathChance: 0.3 }
endings: { redFlagHope: 60, noTruthGap: 2 }
modifiers: { topWorkersDivisor: 3 }
sortie: { maxPeople: 2, food: [4, 8], fanEfficiency: 15, deathChance: 0.15, redrawDiscontent: 5 }
model: { fallHope: -15, fallZeal: -15 }
director: { popDropWindow: 2, popDropMin: 2, hoardingTheftMult: 2, hoardingDays: 5 }
`,"../content/data/combos.yaml":`- id: canteenGranary
  rooms: [canteen, granary]
  nameKey: combo.canteenGranary.name
  modifier: { id: combo.canteenGranary, consumption: { resource: food, mult: 0.95 } }
- id: radioStudy
  rooms: [radio, study]
  nameKey: combo.radioStudy.name
  modifier: { id: combo.radioStudy, production: { rooms: [radio, study], mult: 1.5 } }
- id: bikeDorm
  rooms: [bike, dorm]
  nameKey: combo.bikeDorm.name
  modifier: { id: combo.bikeDorm, production: { rooms: [bike], mult: 1.2 }, restMult: 0.8 }
- id: clinicMushroom
  rooms: [clinic, mushroom]
  nameKey: combo.clinicMushroom.name
  modifier: { id: combo.clinicMushroom, production: { rooms: [clinic], mult: 1.5 } }
- id: militiaGranary
  rooms: [militia, granary]
  nameKey: combo.militiaGranary.name
  modifier: { id: combo.militiaGranary, theftMult: 0.5 }
`,"../content/data/decisions.yaml":`# The 15 M0 council decisions (docs/02 政策法典). Numbers are starting points.
# Modifier ids are "decision.<id>[.<part>]"; core sets source = decision id and the linked-room factor.
# linkedRooms (docs/02 联动房间 → M0 room ids): 大食堂 canteen, 宿舍 dorm, 学习室 study, 民兵值班室 militia,
# 储粮洞 granary, 井口 entrance. 工分榜 / 光荣榜 / 坑道走廊 / 礼堂 are not M0 rooms and 任意生产房间 / 竖井底部
# need no room: those decisions list none. Rooms that are not buildable (canteen, entrance) never halve an effect.

# ---- distribution
- id: potluck
  titleKey: decision.potluck.title
  bodyKey: decision.potluck.body
  category: distribution
  tags: [food, discontent]
  exclusiveWith: workpoints
  linkedRooms: [canteen]
  effects:
    - addModifier: { id: decision.potluck, ration: equal, dailyBars: { discontent: -1 } }
    - addModifier: { id: decision.potluck.slack, startIn: 3, production: { rooms: all, who: topWorkers, mult: 0.85 } }

- id: workpoints
  titleKey: decision.workpoints.title
  bodyKey: decision.workpoints.body
  category: distribution
  tags: [food, power]
  exclusiveWith: potluck
  linkedRooms: []
  effects:
    - addModifier: { id: decision.workpoints, ration: workpoints, production: { rooms: all, mult: 1.15 }, dailyBars: { hope: -1 } }

- id: elderGiveUp
  titleKey: decision.elderGiveUp.title
  bodyKey: decision.elderGiveUp.body
  category: distribution
  tags: [food]
  linkedRooms: [canteen]
  effects:
    - addModifier: { id: decision.elderGiveUp, eldersGiveUp: true, dailyStress: { who: elders, delta: 5 } }

- id: bitterMeal
  titleKey: decision.bitterMeal.title
  bodyKey: decision.bitterMeal.body
  category: distribution
  tags: [food, zeal]
  linkedRooms: [canteen]
  effects:
    - addModifier:
        id: decision.bitterMeal
        consumption: { resource: food, mult: 0.9 }
        dailyBars: { zeal: 1, hope: -1 }
        sickness: { who: children, add: 0.03 }

# ---- labour
- id: bigBattle
  titleKey: decision.bigBattle.title
  bodyKey: decision.bigBattle.body
  category: labor
  tags: [food, power]
  linkedRooms: []
  effects:
    - addModifier: { id: decision.bigBattle, days: 3, production: { rooms: all, mult: 2 } }
    - addModifier: { id: decision.bigBattle.after, startIn: 3, days: 2, production: { rooms: all, mult: 0.7 }, accidentRisk: 0.05 }

- id: threeShifts
  titleKey: decision.threeShifts.title
  bodyKey: decision.threeShifts.body
  category: labor
  tags: [oxygen, beds]
  linkedRooms: [dorm]
  effects:
    - addModifier:
        id: decision.threeShifts
        consumption: { resource: oxygen, mult: 0.85 }
        bedMult: 2
        laborMult: 0.75
        dailyStress: { who: all, delta: 2 }

# ---- thought
- id: dailyReading
  titleKey: decision.dailyReading.title
  bodyKey: decision.dailyReading.body
  category: thought
  tags: [zeal]
  linkedRooms: [study]
  effects:
    - addModifier: { id: decision.dailyReading, laborMult: 0.9, dailyBars: { zeal: 2 }, gapPush: 1 }

- id: model
  titleKey: decision.model.title
  bodyKey: decision.model.body
  category: thought
  tags: [zeal, hope]
  linkedRooms: []
  needsTarget: resident
  effects:
    - zeal: 8
      hope: 5
      target: { mark: model }
      addModifier: { id: decision.model, dailyStress: { who: model, delta: 6 } }

- id: posterBoard
  titleKey: decision.posterBoard.title
  bodyKey: decision.posterBoard.body
  category: thought
  tags: [discontent]
  linkedRooms: []
  effects:
    - setFlag: posterBoard
      addModifier: { id: decision.posterBoard, dailyBars: { discontent: -1 } }

# ---- discipline
- id: patrol
  titleKey: decision.patrol.title
  bodyKey: decision.patrol.body
  category: discipline
  tags: [food]
  linkedRooms: [militia]
  effects:
    - addModifier: { id: decision.patrol, theftMult: 0.3, nightTalkEvery: 2, reserveWorkers: 1 }

- id: denunciation
  titleKey: decision.denunciation.title
  bodyKey: decision.denunciation.body
  category: discipline
  tags: [discontent]
  linkedRooms: []
  needsTarget: resident
  effects:
    - setDiscontent: 0
      target: { mark: criticized, stress: 40, inner: -2, breakRelations: true }
      all: { inner: -1 }
      addModifier: { id: decision.denunciation, days: 5, dailyBars: { hope: -2 } }

# ---- survival
- id: strikeTeam
  titleKey: decision.strikeTeam.title
  bodyKey: decision.strikeTeam.body
  category: survival
  tags: [food, oxygen]
  exclusiveWith: lottery
  linkedRooms: [entrance]
  effects:
    - addModifier: { id: decision.strikeTeam, unlock: sortie }

- id: lottery
  titleKey: decision.lottery.title
  bodyKey: decision.lottery.body
  category: survival
  tags: [food, oxygen]
  exclusiveWith: strikeTeam
  linkedRooms: [entrance]
  effects:
    - addModifier: { id: decision.lottery, unlock: lottery }

- id: digDeep
  titleKey: decision.digDeep.title
  bodyKey: decision.digDeep.body
  category: survival
  tags: [beds]
  linkedRooms: []
  effects:
    - addModifier: { id: decision.digDeep, digMult: 2, collapseRisk: 0.03 }

- id: famineReserve
  titleKey: decision.famineReserve.title
  bodyKey: decision.famineReserve.body
  category: survival
  tags: [food]
  linkedRooms: [granary]
  effects:
    - lockFood: 0.2
      addModifier: { id: decision.famineReserve, foodLock: 0.2 }
`,"../content/data/diary.yaml":`# Diary templates (docs/01 居民系统 日记): one line per resident per night, picked by state, never generated at
# runtime. The night talk shows the most specific template whose conditions all hold (most conditions; ties by seed).
# when: stress / inner are inclusive ranges; hungry / tunnelSleep read the last settlement; recentLoss = a kin or
# mentor died within balance.diary.recentLossDays days. Text vars: {nameKey}. Keep one template with \`when: {}\` so
# every resident always has a line.
templates:
  - { id: plain, textKey: diary.plain, when: {} }
  # stress bands
  - { id: easy, textKey: diary.easy, when: { stress: [0, 29] } }
  - { id: tired, textKey: diary.tired, when: { stress: [30, 59] } }
  - { id: sleepless, textKey: diary.sleepless, when: { stress: [60, 84] } }
  - { id: breaking, textKey: diary.breaking, when: { stress: [85, 100] } }
  # inner
  - { id: believer, textKey: diary.believer, when: { inner: [2, 2] } }
  - { id: hopeful, textKey: diary.hopeful, when: { inner: [1, 1] } }
  - { id: goingAlong, textKey: diary.goingAlong, when: { inner: [0, 0] } }
  - { id: grudging, textKey: diary.grudging, when: { inner: [-1, -1] } }
  - { id: bitter, textKey: diary.bitter, when: { inner: [-2, -2] } }
  # hardship
  - { id: hungry, textKey: diary.hungry, when: { hungry: true } }
  - { id: tunnel, textKey: diary.tunnel, when: { tunnelSleep: true } }
  - { id: loss, textKey: diary.loss, when: { recentLoss: true } }
  # combinations
  - { id: hungryTense, textKey: diary.hungryTense, when: { hungry: true, stress: [60, 100] } }
  - { id: coldHungry, textKey: diary.coldHungry, when: { hungry: true, tunnelSleep: true } }
  - { id: lossBitter, textKey: diary.lossBitter, when: { recentLoss: true, inner: [-2, -1] } }
  - { id: brave, textKey: diary.brave, when: { inner: [1, 2], stress: [60, 100] } }
`,"../content/data/disasters.yaml":`# The day-30 disaster. resolve names a function in src/core/disaster.ts (RESOLVERS); needsTarget asks for a resident.
- id: radiation
  forecastEventKey: disaster.radiation.forecast
  stages:
    - textKey: disaster.radiation.s1
      options:
        - { labelKey: disaster.radiation.s1.sortieOnce, resolve: sortieOnce }
        - { labelKey: disaster.radiation.s1.sealEarly, resolve: sealEarly }
    - textKey: disaster.radiation.s2
      options:
        - { labelKey: disaster.radiation.s2.gatherDeep, resolve: gatherDeep }
        - { labelKey: disaster.radiation.s2.stopWorkshops, resolve: stopWorkshops }
    - textKey: disaster.radiation.s3
      options:
        - { labelKey: disaster.radiation.s3.chooseOpener, resolve: chooseOpener, needsTarget: true }
        - { labelKey: disaster.radiation.s3.drawLots, resolve: drawLots }
`,"../content/data/endings.yaml":`# The seven endings (docs/02 流派与结局). The order of the checks lives in src/core/endings.ts.
- { id: redFlag, titleKey: ending.redFlag.title, cardKey: ending.redFlag.card }
- { id: noTruth, titleKey: ending.noTruth.title, cardKey: ending.noTruth.card }
- { id: recall, titleKey: ending.recall.title, cardKey: ending.recall.card }
- { id: lastBlackboard, titleKey: ending.lastBlackboard.title, cardKey: ending.lastBlackboard.card }
- { id: sisterWell, titleKey: ending.sisterWell.title, cardKey: ending.sisterWell.card }
- { id: radioSilent, titleKey: ending.radioSilent.title, cardKey: ending.radioSilent.card }
- { id: survivors, titleKey: ending.survivors.title, cardKey: ending.survivors.card }
`,"../content/data/events/beats.yaml":`# Guaranteed beats of the opening redesign (docs/superpowers/specs/2026-12-16-开局重设计-design.md).
# Forced events never enter the weighted draw: they fire only on their force day (director.ts).
# Placeholder text until the author reviews them.
- id: evt_fan_noise
  status: approved
  category: fan
  negative: true
  when: { who: { age: [adult, elder] } }
  force: { day: 7 }
  weight: 0
  titleKey: event.evt_fan_noise.title
  textKey: event.evt_fan_noise.text
  options:
    - labelKey: event.evt_fan_noise.send
      effects:
        - { target: { stress: 10 }, hope: 3 }
    - labelKey: event.evt_fan_noise.ignore
      effects:
        - { all: { stress: 3 }, zeal: 2 }
- id: evt_radio_silence
  status: approved
  category: radio
  negative: true
  big: true
  when: { who: { age: [adult, elder] } }
  force: { day: 9, unlessFlag: breakdownHappened }
  weight: 0
  titleKey: event.evt_radio_silence.title
  textKey: event.evt_radio_silence.text
  options:
    - labelKey: event.evt_radio_silence.tell
      effects:
        - { hope: -5 }
    - labelKey: event.evt_radio_silence.hide
      effects:
        - zeal: 2
          addModifier: { id: event.radioSilence.rumour, startIn: 2, days: 3, dailyBars: { discontent: 1 } }
`,"../content/data/events/decisions.yaml":`# Placeholder events that need a signed decision: 12.
- id: evt_potluck_slacker
  status: pending
  category: work
  when: { day: [5, 25], decisions: [potluck] }
  weight: 10
  titleKey: event.evt_potluck_slacker.title
  textKey: event.evt_potluck_slacker.text
  options:
    - labelKey: event.evt_potluck_slacker.name
      effects:
        - { zeal: 2, discontent: 2, target: { stress: 12 } }
    - labelKey: event.evt_potluck_slacker.let
      effects:
        - { hope: -2, addModifier: { id: event.potluckSlacker.slow, days: 3, production: { rooms: all, mult: 0.9 } } }
- id: evt_workpoints_hungry
  status: pending
  category: food
  negative: true
  when: { day: [5, 28], decisions: [workpoints] }
  weight: 10
  titleKey: event.evt_workpoints_hungry.title
  textKey: event.evt_workpoints_hungry.text
  options:
    - labelKey: event.evt_workpoints_hungry.topUp
      effects:
        - { food: -3, discontent: 3 }
    - labelKey: event.evt_workpoints_hungry.rule
      effects:
        - { zeal: 2, target: { health: -10, stress: 10 } }
- id: evt_elder_faint
  status: approved
  category: canteen
  negative: true
  when: { day: [4, 28], decisions: [elderGiveUp], who: { age: [elder] } }
  weight: 10
  titleKey: event.evt_elder_faint.title
  textKey: event.evt_elder_faint.text
  options:
    - labelKey: event.evt_elder_faint.feed
      effects:
        - { food: -3, zeal: -2 }
    - labelKey: event.evt_elder_faint.help
      effects:
        - { hope: -3, target: { health: -12 } }
- id: evt_bitter_child
  status: pending
  category: health
  when: { day: [4, 28], decisions: [bitterMeal], who: { age: [adult, elder], hasKinChild: true } }
  weight: 10
  titleKey: event.evt_bitter_child.title
  textKey: event.evt_bitter_child.text
  options:
    - labelKey: event.evt_bitter_child.exempt
      effects:
        - { food: -2, discontent: 3 }
    - labelKey: event.evt_bitter_child.same
      effects:
        - { zeal: 3, target: { stress: 15, inner: -1 } }
- id: evt_bigbattle_injury
  status: pending
  category: health
  negative: true
  when: { day: [4, 28], decisions: [bigBattle], who: { age: [adult, elder] } }
  weight: 10
  titleKey: event.evt_bigbattle_injury.title
  textKey: event.evt_bigbattle_injury.text
  options:
    - labelKey: event.evt_bigbattle_injury.rest
      effects:
        - { zeal: -3, target: { health: -10 } }
    - labelKey: event.evt_bigbattle_injury.onward
      effects:
        - { food: 3, zeal: 4, target: { health: -20, stress: 10 } }
- id: evt_shift_family
  status: pending
  category: family
  when: { day: [4, 28], decisions: [threeShifts] }
  weight: 10
  titleKey: event.evt_shift_family.title
  textKey: event.evt_shift_family.text
  options:
    - labelKey: event.evt_shift_family.swap
      effects:
        - { discontent: 3, target: { stress: -10 } }
    - labelKey: event.evt_shift_family.keep
      effects:
        - { target: { stress: 15, inner: -1 } }
- id: evt_reading_doze
  status: approved
  category: thought
  when: { day: [4, 28], decisions: [dailyReading] }
  weight: 10
  titleKey: event.evt_reading_doze.title
  textKey: event.evt_reading_doze.text
  options:
    - labelKey: event.evt_reading_doze.criticize
      effects:
        - { zeal: 3, target: { stress: 12, inner: -1, mark: criticized } }
    - labelKey: event.evt_reading_doze.sleep
      effects:
        - { zeal: -3, discontent: 2, target: { stress: -10 } }
- id: evt_model_tired
  status: pending
  category: work
  when: { day: [4, 28], decisions: [model] }
  weight: 10
  titleKey: event.evt_model_tired.title
  textKey: event.evt_model_tired.text
  options:
    - labelKey: event.evt_model_tired.rest
      effects:
        - { zeal: -4, target: { stress: -15 } }
    - labelKey: event.evt_model_tired.onward
      effects:
        - { food: 4, target: { stress: 15, health: -8 } }
- id: evt_poster_aimed
  status: approved
  category: thought
  when: { day: [4, 28], decisions: [posterBoard] }
  weight: 10
  titleKey: event.evt_poster_aimed.title
  textKey: event.evt_poster_aimed.text
  options:
    - labelKey: event.evt_poster_aimed.tear
      effects:
        - { discontent: 4, hope: -1 }
    - labelKey: event.evt_poster_aimed.keep
      effects:
        - { discontent: -3, target: { stress: 15, inner: -1 } }
- id: evt_patrol_catch
  status: pending
  category: theft
  negative: true
  when: { day: [4, 28], decisions: [patrol] }
  weight: 10
  titleKey: event.evt_patrol_catch.title
  textKey: event.evt_patrol_catch.text
  options:
    - labelKey: event.evt_patrol_catch.public
      effects:
        - { food: 2, discontent: -3, target: { stress: 15, mark: criticized } }
    - labelKey: event.evt_patrol_catch.spare
      effects:
        - { discontent: 3, zeal: -2 }
- id: evt_strike_volunteer
  status: pending
  category: outside
  when: { day: [4, 26], decisions: [strikeTeam], who: { age: [adult] } }
  weight: 10
  titleKey: event.evt_strike_volunteer.title
  textKey: event.evt_strike_volunteer.text
  options:
    - labelKey: event.evt_strike_volunteer.go
      effects:
        - { food: 4, target: { stress: 10, health: -10 }, followUp: { event: evt_strike_return, inDays: 3 } }
    - labelKey: event.evt_strike_volunteer.other
      effects:
        - { zeal: -3, target: { stress: 5, stance: -1 } }
- id: evt_strike_return
  status: pending
  category: outside
  when: { decisions: [strikeTeam] }
  weight: 0
  titleKey: event.evt_strike_return.title
  textKey: event.evt_strike_return.text
  options:
    - labelKey: event.evt_strike_return.keep
      effects:
        - { food: 3, target: { stress: 10 } }
    - labelKey: event.evt_strike_return.tell
      effects:
        - { hope: -4, zeal: -2, target: { stress: -5 } }
`,"../content/data/events/general.yaml":`# General placeholder events. With beats.yaml: 25 general events.
- id: evt_mushroom_mold
  status: approved
  category: food
  negative: true
  when: { day: [3, 20], rooms: [mushroom], who: { age: [adult, elder] } }
  weight: 10
  titleKey: event.evt_mushroom_mold.title
  textKey: event.evt_mushroom_mold.text
  options:
    - labelKey: event.evt_mushroom_mold.burn
      effects:
        - { food: -4, hope: -2 }
    - labelKey: event.evt_mushroom_mold.sort
      effects:
        - { target: { health: -12, stress: 5 } }
- id: evt_short_scale
  status: pending
  category: granary
  negative: true
  when: { day: [4, 22], rooms: [granary], who: { age: [adult, elder] } }
  weight: 10
  titleKey: event.evt_short_scale.title
  textKey: event.evt_short_scale.text
  options:
    - labelKey: event.evt_short_scale.audit
      effects:
        - { discontent: -3, target: { stress: 15, mark: criticized } }
    - labelKey: event.evt_short_scale.let
      effects:
        - { food: -2, discontent: 2, followUp: { event: evt_short_scale_again, inDays: 4 } }
- id: evt_short_scale_again
  status: approved
  category: theft
  negative: true
  when: {}
  weight: 0
  titleKey: event.evt_short_scale_again.title
  textKey: event.evt_short_scale_again.text
  options:
    - labelKey: event.evt_short_scale_again.remove
      effects:
        - { discontent: -2, target: { stress: 15, stance: -1, mark: criticized } }
    - labelKey: event.evt_short_scale_again.guard
      effects:
        - { food: -3, discontent: 3, all: { stress: 3 } }
- id: evt_night_bun
  status: approved
  category: theft
  negative: true
  when: { day: [2, 28] }
  weight: 10
  titleKey: event.evt_night_bun.title
  textKey: event.evt_night_bun.text
  options:
    - labelKey: event.evt_night_bun.name
      effects:
        - { discontent: -4, hope: -2, target: { stress: 10, mark: criticized } }
    - labelKey: event.evt_night_bun.talk
      effects:
        - { food: -2, target: { inner: -1 } }
- id: evt_hidden_sack
  status: pending
  category: theft
  negative: true
  when: { day: [6, 29], flags: [hoarding] }
  weight: 10
  titleKey: event.evt_hidden_sack.title
  textKey: event.evt_hidden_sack.text
  options:
    - labelKey: event.evt_hidden_sack.seize
      effects:
        - { food: 4, discontent: 4, target: { stress: 20, mark: criticized } }
    - labelKey: event.evt_hidden_sack.blind
      effects:
        - { zeal: -3, discontent: 3 }
- id: evt_child_question
  status: approved
  category: family
  when: { day: [3, 20], who: { age: [adult, elder], hasKinChild: true } }
  weight: 10
  titleKey: event.evt_child_question.title
  textKey: event.evt_child_question.text
  options:
    - labelKey: event.evt_child_question.spring
      effects:
        - { hope: 5, zeal: -2, target: { stress: 5 } }
    - labelKey: event.evt_child_question.truth
      effects:
        - { hope: -3, zeal: 3, all: { stress: 3 } }
- id: evt_broadcast_typo
  status: approved
  category: radio
  when: { day: [2, 25], rooms: [radio] }
  weight: 10
  titleKey: event.evt_broadcast_typo.title
  textKey: event.evt_broadcast_typo.text
  options:
    - labelKey: event.evt_broadcast_typo.selfCrit
      effects:
        - { zeal: 3, target: { stress: 12, mark: criticized } }
    - labelKey: event.evt_broadcast_typo.laugh
      effects:
        - { zeal: -3, hope: 2 }
- id: evt_blackboard_flower
  status: approved
  category: thought
  when: { day: [2, 20] }
  weight: 10
  titleKey: event.evt_blackboard_flower.title
  textKey: event.evt_blackboard_flower.text
  options:
    - labelKey: event.evt_blackboard_flower.praise
      effects:
        - { hope: 4, zeal: -3 }
    - labelKey: event.evt_blackboard_flower.criticize
      effects:
        - { zeal: 3, target: { stress: 10, inner: -1 } }
    - labelKey: event.evt_blackboard_flower.ignore
      effects:
        - { discontent: 2, target: { stance: -1 } }
- id: evt_filter_vs_amp
  status: pending
  category: air
  when: { day: [10, 26], rooms: [radio] }
  weight: 10
  titleKey: event.evt_filter_vs_amp.title
  textKey: event.evt_filter_vs_amp.text
  options:
    - labelKey: event.evt_filter_vs_amp.strip
      effects:
        - { oxygen: 5, hope: -4, addModifier: { id: event.filterVsAmp.noAmp, days: 5, production: { rooms: [radio], mult: 0.5 } } }
    - labelKey: event.evt_filter_vs_amp.keep
      effects:
        - { target: { stress: 8, stance: -1 } }
- id: evt_sprouts_extra
  status: pending
  category: food
  when: { day: [6, 22], rooms: [mushroom] }
  weight: 10
  titleKey: event.evt_sprouts_extra.title
  textKey: event.evt_sprouts_extra.text
  options:
    - labelKey: event.evt_sprouts_extra.yes
      effects:
        - { food: 5, target: { stress: 15, health: -5 } }
    - labelKey: event.evt_sprouts_extra.no
      effects:
        - { hope: -2, target: { stance: -1 } }
- id: evt_night_cough
  status: pending
  category: health
  negative: true
  when: { day: [5, 28] }
  weight: 10
  titleKey: event.evt_night_cough.title
  textKey: event.evt_night_cough.text
  options:
    - labelKey: event.evt_night_cough.separate
      effects:
        - { hope: -2, target: { stress: 12 } }
    - labelKey: event.evt_night_cough.stay
      effects:
        - { all: { stress: 4, health: -3 } }
- id: evt_birthday
  status: pending
  category: family
  when: { day: [5, 25] }
  weight: 10
  titleKey: event.evt_birthday.title
  textKey: event.evt_birthday.text
  options:
    - labelKey: event.evt_birthday.extra
      effects:
        - { food: -2, hope: 3, discontent: 2 }
    - labelKey: event.evt_birthday.same
      effects:
        - { hope: -1, target: { stress: 8 } }
- id: evt_letter_home
  status: approved
  category: family
  when: { day: [3, 18] }
  weight: 10
  titleKey: event.evt_letter_home.title
  textKey: event.evt_letter_home.text
  options:
    - labelKey: event.evt_letter_home.file
      effects:
        - { zeal: 2, target: { inner: -1, stress: 6 } }
    - labelKey: event.evt_letter_home.read
      effects:
        - { hope: 3, all: { stress: 3 } }
- id: evt_rat_nest
  status: pending
  category: granary
  negative: true
  when: { day: [7, 27], rooms: [granary] }
  weight: 10
  titleKey: event.evt_rat_nest.title
  textKey: event.evt_rat_nest.text
  options:
    - labelKey: event.evt_rat_nest.sift
      effects:
        - { food: 3, addModifier: { id: event.ratNest.sift, days: 1, production: { rooms: all, mult: 0.7 } } }
    - labelKey: event.evt_rat_nest.poison
      effects:
        - { food: -2, target: { health: -6, stress: 5 } }
- id: evt_dig_bones
  status: pending
  category: dig
  when: { day: [6, 24], who: { age: [adult, elder] } }
  weight: 10
  titleKey: event.evt_dig_bones.title
  textKey: event.evt_dig_bones.text
  options:
    - labelKey: event.evt_dig_bones.rebury
      effects:
        - { hope: -2, target: { stress: 8 } }
    - labelKey: event.evt_dig_bones.quiet
      effects:
        - { zeal: 2, all: { stress: 5 } }
- id: evt_ration_beg
  status: pending
  category: food
  when: { day: [10, 28], resources: { food: [0, 30] }, who: { age: [adult, elder] } }
  weight: 10
  titleKey: event.evt_ration_beg.title
  textKey: event.evt_ration_beg.text
  options:
    - labelKey: event.evt_ration_beg.allow
      effects:
        - { hope: 3, target: { health: -10 } }
    - labelKey: event.evt_ration_beg.forbid
      effects:
        - { discontent: 3, target: { stress: 10 } }
- id: evt_bunk_quarrel
  status: pending
  category: quarrel
  when: { day: [4, 22], rooms: [dorm] }
  weight: 10
  titleKey: event.evt_bunk_quarrel.title
  textKey: event.evt_bunk_quarrel.text
  options:
    - labelKey: event.evt_bunk_quarrel.swap
      effects:
        - { discontent: 2, target: { stress: -5 } }
    - labelKey: event.evt_bunk_quarrel.both
      effects:
        - { zeal: 2, target: { stress: 8, stance: -1 } }
- id: evt_stale_air
  status: pending
  category: air
  negative: true
  when: { day: [8, 28], resources: { oxygen: [0, 12] } }
  weight: 10
  titleKey: event.evt_stale_air.title
  textKey: event.evt_stale_air.text
  options:
    - labelKey: event.evt_stale_air.lamps
      effects:
        - { oxygen: 3, hope: -3 }
    - labelKey: event.evt_stale_air.crank
      effects:
        - { oxygen: 5, target: { health: -8, stress: 10 } }
- id: evt_vise_broken
  status: pending
  category: work
  when: { day: [5, 26], rooms: [workshop] }
  weight: 10
  titleKey: event.evt_vise_broken.title
  textKey: event.evt_vise_broken.text
  options:
    - labelKey: event.evt_vise_broken.wait
      effects:
        - { addModifier: { id: event.viseBroken.down, days: 3, production: { rooms: [workshop], mult: 0.7 } } }
    - labelKey: event.evt_vise_broken.overnight
      effects:
        - { target: { stress: 15, health: -3 } }
- id: evt_old_song
  status: pending
  category: thought
  when: { day: [12, 29] }
  weight: 10
  titleKey: event.evt_old_song.title
  textKey: event.evt_old_song.text
  options:
    - labelKey: event.evt_old_song.stop
      effects:
        - { zeal: 2, target: { stress: 8, inner: -1 } }
    - labelKey: event.evt_old_song.sing
      effects:
        - { hope: 4, zeal: -3 }
- id: evt_extra_ladle
  status: approved
  category: canteen
  when: { day: [3, 20], rooms: [canteen] }
  weight: 10
  titleKey: event.evt_extra_ladle.title
  textKey: event.evt_extra_ladle.text
  options:
    - labelKey: event.evt_extra_ladle.check
      effects:
        - { discontent: -3, target: { stress: 10, mark: criticized } }
    - labelKey: event.evt_extra_ladle.drop
      effects:
        - { food: -1, discontent: 4 }
- id: evt_seep_water
  status: pending
  category: dig
  when: { day: [5, 20] }
  weight: 10
  titleKey: event.evt_seep_water.title
  textKey: event.evt_seep_water.text
  options:
    - labelKey: event.evt_seep_water.plug
      effects:
        - { target: { stress: 10, health: -5 } }
    - labelKey: event.evt_seep_water.divert
      effects:
        - { food: 4, followUp: { event: evt_seep_flood, inDays: 3 } }
- id: evt_seep_flood
  status: pending
  category: dig
  negative: true
  when: {}
  weight: 0
  titleKey: event.evt_seep_flood.title
  textKey: event.evt_seep_flood.text
  options:
    - labelKey: event.evt_seep_flood.abandon
      effects:
        - { food: -5, hope: -2 }
    - labelKey: event.evt_seep_flood.salvage
      effects:
        - { food: -2, target: { health: -10, stress: 10 } }
`,"../content/data/events/traits.yaml":`# Placeholder events about a resident with a given trait: 8.
- id: evt_activist_report
  status: approved
  category: theft
  when: { day: [3, 27], traitsAny: [activist] }
  weight: 10
  titleKey: event.evt_activist_report.title
  textKey: event.evt_activist_report.text
  options:
    - labelKey: event.evt_activist_report.seize
      effects:
        - { food: 2, discontent: 3, all: { stress: 3 } }
    - labelKey: event.evt_activist_report.shush
      effects:
        - { zeal: -3, target: { stress: 10, stance: -1 } }
- id: evt_peacemaker_cover
  status: approved
  category: quarrel
  when: { day: [3, 27], traitsAny: [peacemaker] }
  weight: 10
  titleKey: event.evt_peacemaker_cover.title
  textKey: event.evt_peacemaker_cover.text
  options:
    - labelKey: event.evt_peacemaker_cover.accept
      effects:
        - { discontent: -3, target: { stress: 12 } }
    - labelKey: event.evt_peacemaker_cover.truth
      effects:
        - { discontent: 3, hope: -2, target: { stress: -5 } }
- id: evt_protective_child
  status: approved
  category: family
  when: { day: [3, 27], traitsAny: [protective], rooms: [mushroom], who: { age: [adult, elder], hasKinChild: true } }
  weight: 10
  titleKey: event.evt_protective_child.title
  textKey: event.evt_protective_child.text
  options:
    - labelKey: event.evt_protective_child.yield
      effects:
        - { hope: 2, addModifier: { id: event.protectiveChild.short, days: 3, production: { rooms: [mushroom], mult: 0.85 } } }
    - labelKey: event.evt_protective_child.insist
      effects:
        - { food: 2, target: { stress: 15, inner: -1 } }
- id: evt_proud_refuse
  status: approved
  category: health
  when: { day: [3, 27], traitsAny: [proud] }
  weight: 10
  titleKey: event.evt_proud_refuse.title
  textKey: event.evt_proud_refuse.text
  options:
    - labelKey: event.evt_proud_refuse.force
      effects:
        - { target: { stress: 10, health: 10, stance: -1 } }
    - labelKey: event.evt_proud_refuse.let
      effects:
        - { target: { health: -10 } }
- id: evt_stubborn_old_way
  status: approved
  category: food
  when: { day: [3, 27], traitsAny: [stubborn], rooms: [mushroom], who: { age: [adult, elder] } }
  weight: 10
  titleKey: event.evt_stubborn_old_way.title
  textKey: event.evt_stubborn_old_way.text
  options:
    - labelKey: event.evt_stubborn_old_way.listen
      effects:
        - { food: 4, zeal: -3, discontent: 2 }
    - labelKey: event.evt_stubborn_old_way.rule
      effects:
        - { zeal: 2, target: { stress: 12, inner: -1 } }
- id: evt_tightlipped_secret
  status: pending
  category: discipline
  when: { day: [5, 27], traitsAny: [tightLipped] }
  weight: 10
  titleKey: event.evt_tightlipped_secret.title
  textKey: event.evt_tightlipped_secret.text
  options:
    - labelKey: event.evt_tightlipped_secret.press
      effects:
        - { discontent: -2, target: { stress: 20, inner: -1 } }
    - labelKey: event.evt_tightlipped_secret.drop
      effects:
        - { discontent: 3 }
- id: evt_timid_dark
  status: approved
  category: fan
  when: { day: [3, 27], traitsAny: [timid], who: { age: [adult, elder] } }
  weight: 10
  titleKey: event.evt_timid_dark.title
  textKey: event.evt_timid_dark.text
  options:
    - labelKey: event.evt_timid_dark.swap
      effects:
        - { zeal: -2, discontent: 2 }
    - labelKey: event.evt_timid_dark.send
      effects:
        - { oxygen: 4, target: { stress: 18 } }
- id: evt_warm_share
  status: pending
  category: canteen
  when: { day: [5, 28], traitsAny: [warmHearted] }
  weight: 10
  titleKey: event.evt_warm_share.title
  textKey: event.evt_warm_share.text
  options:
    - labelKey: event.evt_warm_share.allow
      effects:
        - { hope: 3, target: { health: -10 } }
    - labelKey: event.evt_warm_share.stop
      effects:
        - { discontent: 2, target: { stress: 8 } }
`,"../content/data/map-huangtushan.yaml":`id: huangtushan
nameKey: map.huangtushan.name
slots:
  - { id: A0, layer: 0, size: small, fixedRoom: entrance }
  - { id: A1, layer: 1, size: large, fixedRoom: canteen }
  - { id: B1, layer: 1, size: medium }
  - { id: D1, layer: 1, size: small, note: "靠近山体外壁，可以开观察口" }
  - { id: A2, layer: 2, size: medium, fixedRoom: dorm }
  - { id: B2, layer: 2, size: medium }
  - { id: C2, layer: 2, size: small, note: "紧邻通风竖井" }
  - { id: A3, layer: 3, size: medium }
  - { id: B3, layer: 3, size: large }
  - { id: C3, layer: 3, size: small, fixedRoom: fan, note: "风机已装好，但开局没有坑道通到这里，无法检修" }
  - { id: A4, layer: 4, size: medium }
  - { id: B4, layer: 4, size: medium, note: "全图的交通枢纽" }
  - { id: C4, layer: 4, size: small }
  - { id: A5, layer: 5, size: small }
  - { id: B5, layer: 5, size: medium }
  - { id: C5, layer: 5, size: large, note: "全图最深，灾难日最安全" }
tunnels:
  - { id: A0-A1, a: A0, b: A1 }
  - { id: A1-B1, a: A1, b: B1 }
  - { id: A1-A2, a: A1, b: A2 }
  - { id: B1-D1, a: B1, b: D1 }
  - { id: B1-B2, a: B1, b: B2 }
  - { id: A2-B2, a: A2, b: B2 }
  - { id: A2-A3, a: A2, b: A3 }
  - { id: B2-C2, a: B2, b: C2 }
  - { id: C2-C3, a: C2, b: C3 }
  - { id: A3-B3, a: A3, b: B3 }
  - { id: B3-C3, a: B3, b: C3 }
  - { id: B3-B4, a: B3, b: B4 }
  - { id: B4-A4, a: B4, b: A4 }
  - { id: B4-C4, a: B4, b: C4 }
  - { id: B4-B5, a: B4, b: B5 }
  - { id: B5-A5, a: B5, b: A5 }
  - { id: B5-C5, a: B5, b: C5 }
startOpenTunnels: [A0-A1, A1-A2]
fanSlot: C3
entranceSlot: A0
`,"../content/data/names.yaml":`# Forms of address (称呼), drawn without repeat. Each entry is an i18n key.
elder: [name.elder.chen, name.elder.zhou, name.elder.yang, name.elder.zhao, name.elder.sun, name.elder.ma, name.elder.guo, name.elder.he, name.elder.tian, name.elder.feng, name.elder.cao, name.elder.qin]
adult: [name.adult.li, name.adult.liu, name.adult.wang, name.adult.zhang, name.adult.wu, name.adult.hu, name.adult.lin, name.adult.song, name.adult.xu, name.adult.gao, name.adult.han, name.adult.deng, name.adult.pan, name.adult.luo]
child: [name.child.xiaoman, name.child.shitou, name.child.dongdong, name.child.niuniu, name.child.tiezhu, name.child.chunsheng, name.child.xiaoyan, name.child.maodan, name.child.hongxing, name.child.xiaoqiang, name.child.lingling, name.child.pangpang]
`,"../content/data/rooms.yaml":`# Opening rooms (fixed on the map) and the M0 buildable rooms.
# Workstations: small 1, medium 2 (big workshops 3), large 4.
# power: drawn on days the room has at least one worker. specialty: residents with it produce ×specialtyMult here.
# Tags: caveOk = may be built in a natural cave; seepOk = not damp on a seep slot; childOk = children may work here.
- { id: entrance, nameKey: room.entrance.name, buildable: false, sizes: [small], workers: { small: 1, medium: 1, large: 1 }, tags: [] }
- { id: canteen, nameKey: room.canteen.name, buildable: false, sizes: [large], workers: { small: 1, medium: 2, large: 4 }, tags: [caveOk] }
- { id: dorm, nameKey: room.dorm.name, buildable: true, sizes: [medium, large], workers: { small: 0, medium: 0, large: 0 }, produces: beds, tags: [seepOk] }
- { id: fan, nameKey: room.fan.name, buildable: false, sizes: [small], workers: { small: 1, medium: 1, large: 1 }, produces: repair, specialty: mechanic, tags: [] }
- { id: mushroom, nameKey: room.mushroom.name, buildable: true, sizes: [small, medium, large], workers: { small: 1, medium: 2, large: 4 }, produces: food, specialty: planting, tags: [childOk, caveOk, seepOk] }
- { id: granary, nameKey: room.granary.name, buildable: true, sizes: [small, medium, large], workers: { small: 1, medium: 2, large: 4 }, produces: storage, specialty: clerk, tags: [] }
- { id: workshop, nameKey: room.workshop.name, buildable: true, sizes: [medium, large], workers: { small: 1, medium: 3, large: 4 }, produces: repair, power: 1, specialty: mechanic, tags: [] }
- { id: bike, nameKey: room.bike.name, buildable: true, sizes: [small, medium, large], workers: { small: 1, medium: 3, large: 4 }, produces: power, specialty: labor, tags: [] }
- { id: radio, nameKey: room.radio.name, buildable: true, sizes: [small, medium, large], workers: { small: 1, medium: 2, large: 4 }, produces: hope, power: 1, specialty: broadcast, tags: [] }
- { id: study, nameKey: room.study.name, buildable: true, sizes: [small, medium, large], workers: { small: 1, medium: 2, large: 4 }, produces: zeal, specialty: clerk, tags: [] }
- { id: clinic, nameKey: room.clinic.name, buildable: true, sizes: [small, medium, large], workers: { small: 1, medium: 2, large: 4 }, produces: heal, specialty: medic, tags: [] }
- { id: militia, nameKey: room.militia.name, buildable: true, sizes: [small, medium, large], workers: { small: 1, medium: 2, large: 4 }, produces: patrol, specialty: labor, tags: [] }
`,"../content/data/traits.yaml":`# 8 traits from docs/01 居民系统. breakdownWeights are starting values (psyche.ts draws breakdowns by them).
- { id: stubborn, nameKey: trait.stubborn.name, breakdownWeights: { slack: 1, sick: 1, hoard: 1, poster: 3, leave: 1, riot: 2, standUp: 2 } }
- { id: tightLipped, nameKey: trait.tightLipped.name, breakdownWeights: { slack: 3, sick: 2, hoard: 2, poster: 0, leave: 2, riot: 0, standUp: 1 } }
- { id: warmHearted, nameKey: trait.warmHearted.name, breakdownWeights: { slack: 1, sick: 2, hoard: 0, poster: 1, leave: 1, riot: 0, standUp: 3 } }
- { id: proud, nameKey: trait.proud.name, breakdownWeights: { slack: 2, sick: 1, hoard: 1, poster: 2, leave: 2, riot: 1, standUp: 1 } }
- { id: timid, nameKey: trait.timid.name, breakdownWeights: { slack: 2, sick: 3, hoard: 2, poster: 0, leave: 3, riot: 0, standUp: 0 } }
- { id: protective, nameKey: trait.protective.name, breakdownWeights: { slack: 1, sick: 1, hoard: 3, poster: 1, leave: 1, riot: 2, standUp: 2 } }
- { id: peacemaker, nameKey: trait.peacemaker.name, breakdownWeights: { slack: 2, sick: 3, hoard: 1, poster: 0, leave: 1, riot: 0, standUp: 2 } }
- { id: activist, nameKey: trait.activist.name, breakdownWeights: { slack: 0, sick: 1, hoard: 0, poster: 3, leave: 0, riot: 1, standUp: 3 } }
`,"../content/i18n/en.yaml":`map.huangtushan.name: Loess Hill
room.entrance.name: Shaft Entrance
room.canteen.name: Canteen
room.dorm.name: Dormitory
room.fan.name: Fan Room
room.mushroom.name: Mushroom and Sprout Room
room.granary.name: Grain Store
room.workshop.name: Repair Workshop
room.bike.name: Bicycle Generator Room
room.radio.name: Broadcast Room
room.study.name: Study Room
room.clinic.name: Clinic
room.militia.name: Militia Duty Room
name.elder.chen: Old Chen
name.elder.zhou: Old Zhou
name.elder.yang: Old Yang
name.elder.zhao: Old Zhao
name.elder.sun: Old Sun
name.elder.ma: Old Ma
name.elder.guo: Old Guo
name.elder.he: Old He
name.elder.tian: Old Tian
name.elder.feng: Old Feng
name.elder.cao: Old Cao
name.elder.qin: Old Qin
name.adult.li: Xiao Li
name.adult.liu: Da Liu
name.adult.wang: Xiao Wang
name.adult.zhang: Da Zhang
name.adult.wu: Xiao Wu
name.adult.hu: Xiao Hu
name.adult.lin: Xiao Lin
name.adult.song: Da Song
name.adult.xu: Xiao Xu
name.adult.gao: Da Gao
name.adult.han: Xiao Han
name.adult.deng: Xiao Deng
name.adult.pan: Da Pan
name.adult.luo: Xiao Luo
name.child.xiaoman: Xiaoman
name.child.shitou: Shitou
name.child.dongdong: Dongdong
name.child.niuniu: Niuniu
name.child.tiezhu: Tiezhu
name.child.chunsheng: Chunsheng
name.child.xiaoyan: Xiaoyan
name.child.maodan: Maodan
name.child.hongxing: Hongxing
name.child.xiaoqiang: Xiaoqiang
name.child.lingling: Lingling
name.child.pangpang: Pangpang
archetype.oldSecretary.name: Old Party Secretary
archetype.oldSecretary.outfit: "Faded old army tunic without collar tabs, padded greatcoat over the shoulders"
archetype.militiaLeader.name: Militia Platoon Leader
archetype.militiaLeader.outfit: "Army-green jacket, webbing belt, canvas shoes, red armband"
archetype.announcer.name: Announcer
archetype.announcer.outfit: "White shirt, blue trousers, two braids"
archetype.barefootDoctor.name: Barefoot Doctor
archetype.barefootDoctor.outfit: "White coat over a blue cotton shirt, straw hat on the back"
archetype.masterWorker.name: Master Worker
archetype.masterWorker.outfit: "Denim bib overalls, flat cap"
archetype.technician.name: Technician
archetype.technician.outfit: "Grey tunic suit, sleeve covers, black-rimmed glasses"
archetype.educatedYouth.name: Sent-down Youth
archetype.educatedYouth.outfit: "Army-green jacket, white sneakers"
archetype.cook.name: Cook
archetype.cook.outfit: "White apron, white cap, sleeve covers"
archetype.storekeeper.name: Storekeeper
archetype.storekeeper.outfit: "Blue tunic suit, sleeve covers"
archetype.grandma.name: Granny
archetype.grandma.outfit: "Blue side-fastened jacket, hair bun, cloth shoes"
archetype.oldFarmer.name: Old Farmer
archetype.oldFarmer.outfit: "Black padded jacket, white towel tied on the head"
archetype.redGuardChild.name: Little Red Soldier
archetype.redGuardChild.outfit: "White shirt, blue trousers, little army cap, red scarf"
trait.stubborn.name: Stubborn
trait.tightLipped.name: Tight-lipped
trait.warmHearted.name: Warm-hearted
trait.proud.name: Proud
trait.timid.name: Timid
trait.protective.name: Protective
trait.peacemaker.name: Peacemaker
trait.activist.name: Activist
log.dig.halfway: TODO
log.dig.done: TODO
log.oldShelter.found: TODO
log.build.done: "{roomKey} built at {slot}."
log.reinforce.done: TODO
log.collapse: TODO
log.collapse.injury: TODO
log.power.fanOff: "No power: the fan has stopped."
log.power.dark: "Not enough power for the lights. The shaft is dark."
log.power.roomOff: "Not enough power: the {roomKey} at {slot} stood idle."
log.food.hungry: "{nameKey} went hungry today."
log.beds.tunnel: "{nameKey} has no bed and sleeps in the tunnel tonight."
log.accident: "{nameKey} was hurt in an accident at {slot}."
log.study: "A study session was held. Zeal +{zeal}."
log.radio: "The radio room was on the air all day. Hope +{hope}."
log.power.fanDisabled: "The fan room is out of action: the fan has stopped."
log.breakdown.slack: "{nameKey} cracked and downed tools: no work for the next two days."
log.breakdown.sick: "{nameKey} cracked and fell ill."
log.breakdown.hoard: "{nameKey} cracked and hid away some rations."
log.breakdown.poster: "{nameKey} cracked and put up a big-character poster in the canteen."
log.breakdown.leave: "{nameKey} cracked, rolled up the bedding and left the shaft."
log.breakdown.riot: "{nameKey} cracked and led a disturbance."
log.breakdown.standUp: "{nameKey} reached the limit, yet stood up and rallied everyone."
log.outburst: "Everything held back came out at once: everyone showed what they really think."
log.sick: "{nameKey} fell ill."
log.recovered: "{nameKey} has recovered and can work again."
log.death.health: "{nameKey} did not pull through."
log.death.oxygen: "{nameKey} suffocated in a stuffy room."
log.death.suffocated: "The air in the shaft was too thin; {nameKey} did not come round."
log.death.food: "{nameKey} starved to death."
log.giveUp.leave: "{nameKey} saw no hope and walked out of the shaft."
log.giveUp.slack: "{nameKey} saw no hope and would not get up."
log.leave: "{nameKey} left the shaft."
decision.potluck.title: "Council decision: one big pot"
decision.potluck.body: "Everyone gets the same ration, however much they work. After three days the hardest workers start to ease off and produce 15% less."
decision.workpoints.title: "Council decision: eat by work points"
decision.workpoints.body: "More work, more food: output +15%. When food runs short the lowest earners go hungry first, the old and the young last in line; hope falls every day."
decision.elderGiveUp.title: "Council decision: the old give up their rations"
decision.elderGiveUp.body: "Elders draw half a ration; the rest goes to the workers. Named people give it up, and their stress rises every day."
decision.bitterMeal.title: "Council decision: bitterness meals"
decision.bitterMeal.body: "Regular meals of wild greens and bran: food use -10%, zeal rises daily. Hope falls daily and children fall sick more often."
decision.bigBattle.title: "Council decision: the big battle"
decision.bigBattle.body: "Output doubles for three days. For the two days after, everyone is spent: output 70% and more accidents."
decision.threeShifts.title: "Council decision: three shifts"
decision.threeShifts.body: "Half the shaft sleeps by day: twice the beds, less oxygen used. Half as many can work at once, families stop seeing each other, and everyone's stress rises."
decision.dailyReading.title: "Council decision: daily reading"
decision.dailyReading.body: "An hour of study every day: zeal rises steadily. An hour less work, and what people say drifts further from what they think."
decision.model.title: "Council decision: set up a model worker"
decision.model.body: "One resident goes on the honour board: zeal and hope rise. That person's stress rises every day; if they break, the whole shaft loses heart."
decision.posterBoard.title: "Council decision: a big-character poster wall"
decision.posterBoard.body: "A wall where anyone may post their views: discontent has an outlet. A poster may name someone, or you."
decision.patrol.title: "Council decision: militia patrols"
decision.patrol.body: "One worker a day patrols: far less theft and hoarding. Bed checks at night halve the nights you can talk to someone."
decision.denunciation.title: "Council decision: a struggle session"
decision.denunciation.body: "One person is denounced and discontent drops to nothing on the spot. The target carries it for good and their family cut them off; everyone hides their true thoughts deeper, and hope falls for five days."
decision.strikeTeam.title: "Council decision: a strike team"
decision.strikeTeam.body: "One or two people may go up to the surface for filters and food. The volunteers are always the most capable, and any of them may not come back."
decision.lottery.title: "Council decision: draw lots to go up"
decision.lottery.body: "Who goes up is decided by lot, the same odds for all. When the lot falls on a child's parent, you decide whether it counts."
decision.digDeep.title: "Council decision: dig deep"
decision.digDeep.body: "Faster digging: two people get through hard rock in a day. Loose-soil rooms are more likely to cave in."
decision.famineReserve.title: "Council decision: a famine reserve"
decision.famineReserve.body: "A fifth of the food is sealed away now, and a fifth of each day's harvest after, kept for the end. Someone goes short today."
log.sign: "The council issued a decision: {titleKey}."
log.model.fall: "The model worker {nameKey} broke, and the shaft's spirit broke a little with them."
log.lottery.drawn: "The lot fell on {nameKey}; they go up today."
log.lottery.redraw: "The lot on {nameKey} does not count; lots are drawn again. People are talking."
log.sortie.back: "{nameKey} came back from the surface with {food} food and filters; fan efficiency +{fan}."
log.sortie.lost: "{nameKey} went up and never came back."
combo.canteenGranary.name: Pantry Link
combo.radioStudy.name: Loudspeaker Class
combo.bikeDorm.name: Rest by the Pedals
combo.clinicMushroom.name: Medicinal Mushrooms
combo.militiaGranary.name: Grain Watch
log.combo.formed: "{nameKey} is now connected; the two rooms start helping each other."
event.evt_fan_noise.title: TODO
event.evt_fan_noise.text: TODO
event.evt_fan_noise.send: TODO
event.evt_fan_noise.ignore: TODO
event.evt_radio_silence.title: TODO
event.evt_radio_silence.text: TODO
event.evt_radio_silence.tell: TODO
event.evt_radio_silence.hide: TODO
event.evt_mushroom_mold.title: TODO
event.evt_mushroom_mold.text: TODO
event.evt_mushroom_mold.burn: TODO
event.evt_mushroom_mold.sort: TODO
event.evt_short_scale.title: TODO
event.evt_short_scale.text: TODO
event.evt_short_scale.audit: TODO
event.evt_short_scale.let: TODO
event.evt_short_scale_again.title: TODO
event.evt_short_scale_again.text: TODO
event.evt_short_scale_again.remove: TODO
event.evt_short_scale_again.guard: TODO
event.evt_night_bun.title: TODO
event.evt_night_bun.text: TODO
event.evt_night_bun.name: TODO
event.evt_night_bun.talk: TODO
event.evt_hidden_sack.title: TODO
event.evt_hidden_sack.text: TODO
event.evt_hidden_sack.seize: TODO
event.evt_hidden_sack.blind: TODO
event.evt_child_question.title: TODO
event.evt_child_question.text: TODO
event.evt_child_question.spring: TODO
event.evt_child_question.truth: TODO
event.evt_broadcast_typo.title: TODO
event.evt_broadcast_typo.text: TODO
event.evt_broadcast_typo.selfCrit: TODO
event.evt_broadcast_typo.laugh: TODO
event.evt_blackboard_flower.title: TODO
event.evt_blackboard_flower.text: TODO
event.evt_blackboard_flower.praise: TODO
event.evt_blackboard_flower.criticize: TODO
event.evt_blackboard_flower.ignore: TODO
event.evt_filter_vs_amp.title: TODO
event.evt_filter_vs_amp.text: TODO
event.evt_filter_vs_amp.strip: TODO
event.evt_filter_vs_amp.keep: TODO
event.evt_sprouts_extra.title: TODO
event.evt_sprouts_extra.text: TODO
event.evt_sprouts_extra.yes: TODO
event.evt_sprouts_extra.no: TODO
event.evt_night_cough.title: TODO
event.evt_night_cough.text: TODO
event.evt_night_cough.separate: TODO
event.evt_night_cough.stay: TODO
event.evt_birthday.title: TODO
event.evt_birthday.text: TODO
event.evt_birthday.extra: TODO
event.evt_birthday.same: TODO
event.evt_letter_home.title: TODO
event.evt_letter_home.text: TODO
event.evt_letter_home.file: TODO
event.evt_letter_home.read: TODO
event.evt_rat_nest.title: TODO
event.evt_rat_nest.text: TODO
event.evt_rat_nest.sift: TODO
event.evt_rat_nest.poison: TODO
event.evt_dig_bones.title: TODO
event.evt_dig_bones.text: TODO
event.evt_dig_bones.rebury: TODO
event.evt_dig_bones.quiet: TODO
event.evt_ration_beg.title: TODO
event.evt_ration_beg.text: TODO
event.evt_ration_beg.allow: TODO
event.evt_ration_beg.forbid: TODO
event.evt_bunk_quarrel.title: TODO
event.evt_bunk_quarrel.text: TODO
event.evt_bunk_quarrel.swap: TODO
event.evt_bunk_quarrel.both: TODO
event.evt_stale_air.title: TODO
event.evt_stale_air.text: TODO
event.evt_stale_air.lamps: TODO
event.evt_stale_air.crank: TODO
event.evt_vise_broken.title: TODO
event.evt_vise_broken.text: TODO
event.evt_vise_broken.wait: TODO
event.evt_vise_broken.overnight: TODO
event.evt_old_song.title: TODO
event.evt_old_song.text: TODO
event.evt_old_song.stop: TODO
event.evt_old_song.sing: TODO
event.evt_extra_ladle.title: TODO
event.evt_extra_ladle.text: TODO
event.evt_extra_ladle.check: TODO
event.evt_extra_ladle.drop: TODO
event.evt_seep_water.title: TODO
event.evt_seep_water.text: TODO
event.evt_seep_water.plug: TODO
event.evt_seep_water.divert: TODO
event.evt_seep_flood.title: TODO
event.evt_seep_flood.text: TODO
event.evt_seep_flood.abandon: TODO
event.evt_seep_flood.salvage: TODO
event.evt_potluck_slacker.title: TODO
event.evt_potluck_slacker.text: TODO
event.evt_potluck_slacker.name: TODO
event.evt_potluck_slacker.let: TODO
event.evt_workpoints_hungry.title: TODO
event.evt_workpoints_hungry.text: TODO
event.evt_workpoints_hungry.topUp: TODO
event.evt_workpoints_hungry.rule: TODO
event.evt_elder_faint.title: TODO
event.evt_elder_faint.text: TODO
event.evt_elder_faint.feed: TODO
event.evt_elder_faint.help: TODO
event.evt_bitter_child.title: TODO
event.evt_bitter_child.text: TODO
event.evt_bitter_child.exempt: TODO
event.evt_bitter_child.same: TODO
event.evt_bigbattle_injury.title: TODO
event.evt_bigbattle_injury.text: TODO
event.evt_bigbattle_injury.rest: TODO
event.evt_bigbattle_injury.onward: TODO
event.evt_shift_family.title: TODO
event.evt_shift_family.text: TODO
event.evt_shift_family.swap: TODO
event.evt_shift_family.keep: TODO
event.evt_reading_doze.title: TODO
event.evt_reading_doze.text: TODO
event.evt_reading_doze.criticize: TODO
event.evt_reading_doze.sleep: TODO
event.evt_model_tired.title: TODO
event.evt_model_tired.text: TODO
event.evt_model_tired.rest: TODO
event.evt_model_tired.onward: TODO
event.evt_poster_aimed.title: TODO
event.evt_poster_aimed.text: TODO
event.evt_poster_aimed.tear: TODO
event.evt_poster_aimed.keep: TODO
event.evt_patrol_catch.title: TODO
event.evt_patrol_catch.text: TODO
event.evt_patrol_catch.public: TODO
event.evt_patrol_catch.spare: TODO
event.evt_strike_volunteer.title: TODO
event.evt_strike_volunteer.text: TODO
event.evt_strike_volunteer.go: TODO
event.evt_strike_volunteer.other: TODO
event.evt_strike_return.title: TODO
event.evt_strike_return.text: TODO
event.evt_strike_return.keep: TODO
event.evt_strike_return.tell: TODO
event.evt_activist_report.title: TODO
event.evt_activist_report.text: TODO
event.evt_activist_report.seize: TODO
event.evt_activist_report.shush: TODO
event.evt_peacemaker_cover.title: TODO
event.evt_peacemaker_cover.text: TODO
event.evt_peacemaker_cover.accept: TODO
event.evt_peacemaker_cover.truth: TODO
event.evt_protective_child.title: TODO
event.evt_protective_child.text: TODO
event.evt_protective_child.yield: TODO
event.evt_protective_child.insist: TODO
event.evt_proud_refuse.title: TODO
event.evt_proud_refuse.text: TODO
event.evt_proud_refuse.force: TODO
event.evt_proud_refuse.let: TODO
event.evt_stubborn_old_way.title: TODO
event.evt_stubborn_old_way.text: TODO
event.evt_stubborn_old_way.listen: TODO
event.evt_stubborn_old_way.rule: TODO
event.evt_tightlipped_secret.title: TODO
event.evt_tightlipped_secret.text: TODO
event.evt_tightlipped_secret.press: TODO
event.evt_tightlipped_secret.drop: TODO
event.evt_timid_dark.title: TODO
event.evt_timid_dark.text: TODO
event.evt_timid_dark.swap: TODO
event.evt_timid_dark.send: TODO
event.evt_warm_share.title: TODO
event.evt_warm_share.text: TODO
event.evt_warm_share.allow: TODO
event.evt_warm_share.stop: TODO
log.arrivals.accepted: "The shaft took in {count} newcomers."
log.arrivals.overCap: "There is no more room: {count} more could not be taken in and had to look elsewhere."
log.arrivals.refused: "The hatch stayed shut. {count} newcomers turned and walked away."
diary.plain: "{nameKey}'s diary: Nothing to write today. The lamp seems dimmer again."
diary.easy: "{nameKey}'s diary: Slept well. Dreamt of quilts airing in the sun up top."
diary.tired: "{nameKey}'s diary: My back aches. I counted the days. Still a long way."
diary.sleepless: "{nameKey}'s diary: Kept waking up. I keep hearing earth trickle from the ceiling."
diary.breaking: "{nameKey}'s diary: I can't hold on much longer. Nobody talk to me."
diary.believer: "{nameKey}'s diary: Grit your teeth and it passes. I trust the people down here."
diary.hopeful: "{nameKey}'s diary: Everyone still pulls their weight. As long as there's work, there's hope."
diary.goingAlong: "{nameKey}'s diary: I raised my hand at the meeting too. So what."
diary.grudging: "{nameKey}'s diary: I don't say it, but I don't accept it. Why is it always us?"
diary.bitter: "{nameKey}'s diary: This shaft will go wrong sooner or later. I need a way out of my own."
diary.hungry: "{nameKey}'s diary: My stomach growled all night. I split the bun in three and it still wasn't enough."
diary.tunnel: "{nameKey}'s diary: The tunnel is damp. Every time I turn over I get a neckful of dirt."
diary.loss: "{nameKey}'s diary: He's gone. I put his shoes away. Nobody gets them."
diary.hungryTense: "{nameKey}'s diary: So hungry my eyes swim. Everyone's bowl looks fuller than mine."
diary.coldHungry: "{nameKey}'s diary: Cold and hungry, lying in the tunnel counting drips."
diary.lossBitter: "{nameKey}'s diary: Someone died, and the meeting brushed it off in one sentence. I'll remember."
diary.brave: "{nameKey}'s diary: I'm worn out, but I can't let the others see it."
diary.rumor: "One more line in {nameKey}'s diary: I think {otherNameKey} says one thing and means another."
disaster.radiation.forecast: "A weather warning on the radio: a radiation storm passes in {days} days. Every shaft must prepare to seal."
disaster.radiation.s1: "The storm is nearly here. One last run outside for supplies, or shut the door now."
disaster.radiation.s1.sortieOnce: "Send someone out for one more run"
disaster.radiation.s1.sealEarly: "No more waiting: seal the door early"
disaster.radiation.s2: "The door is sealed. Days without fresh air ahead. Oxygen must last."
disaster.radiation.s2.gatherDeep: "Everyone into the deepest room; keep still, breathe slow"
disaster.radiation.s2.stopWorkshops: "Stop the workshops and give the power to the fan"
disaster.radiation.s3: "The storm has passed. Someone has to open the door and look outside."
disaster.radiation.s3.chooseOpener: "Name who opens the door"
disaster.radiation.s3.drawLots: "Draw lots"
ending.redFlag.title: "Red Flag Out of the Shaft"
ending.redFlag.card: "A certificate of merit, red border and gold letters: united as one, not a single comrade lost."
ending.noTruth.title: "The Shaft Where No One Spoke the Truth"
ending.noTruth.card: "A flawlessly worded work report. Everyone signed it; not one sentence can be faulted."
ending.recall.title: "Recall"
ending.recall.card: "A big-character poster, the ink still wet. The committee's name has been struck out."
ending.lastBlackboard.title: "The Last Blackboard Bulletin"
ending.lastBlackboard.card: "A photo of a blackboard bulletin. Crooked chalk letters, written by the old and the young together."
ending.sisterWell.title: "A Call from the Sister Shaft"
ending.sisterWell.card: "A silk banner from the sister shaft: through hardship together."
ending.radioSilent.title: "The Broadcast Stopped"
ending.radioSilent.card: "A blank broadcast script."
ending.survivors.title: "Those Who Lived"
ending.survivors.card: "A group photo. There are gaps in the front row, and nobody steps in to fill them."
log.disaster.foodReleased: "Disaster day: the {food} locked famine rations are brought out."
log.disaster.sortie: "{nameKey} went out and brought back {food} rations."
log.disaster.sortie.nobody: "There is nobody left who can go outside."
log.disaster.sortie.death: "{nameKey} did not make it back before the storm."
log.disaster.sealEarly: "The door was sealed early. Whatever was outside stays outside."
log.disaster.gatherDeep: "The whole shaft crowded into the deepest room."
log.disaster.stopWorkshops: "The workshops stopped; every watt went to the fan."
log.disaster.seal.oxygen: "{days} sealed days: oxygen needed {need}, the fan added {fan}, missing {missing}."
log.disaster.seal.death: "{nameKey} did not survive the seal."
log.disaster.seal.food: "{days} sealed days ate {food} rations, {short} short."
log.disaster.opener: "{nameKey} opened the door."
log.disaster.opener.death: "{nameKey} collapsed after opening the door and never got up."
ui.header: "======== Day {day} · {phaseKey} ========"
ui.phase.engineering: Engineering
ui.phase.assign: Work assignment
ui.phase.event: Event
ui.phase.council: Council
ui.phase.arrivals: Arrivals
ui.phase.nightTalk: Night talk
ui.phase.disaster: Disaster
ui.phase.ended: Ending
ui.battery: "Battery: {days} days left"
ui.resources: "Food {food} (locked {locked})  Oxygen {oxygen}/{cap}  Fan efficiency {fan}%"
ui.bars: "Hope {hope}  Discontent {discontent}  Zeal {zeal}"
ui.slots: "Rooms: {list}"
ui.slot.room: "{slot} {roomKey}"
ui.slot.empty: "{slot} empty"
ui.slot.disabled: " (out of use for {days} days)"
ui.signed: "Signed decisions: {list}"
ui.residents: "Residents:"
ui.resident: "  {n}. {nameKey} ({archetypeKey}) health {health} stress {stress} stance: {stanceKey}"
ui.resident.inner: " inner: {innerKey}"
ui.resident.status: " [{statusKey}]"
ui.gone.dead: "Died: {list}"
ui.gone.left: "Left: {list}"
ui.mind.n2: firmly against
ui.mind.n1: grumbling
ui.mind.0: going along
ui.mind.p1: supportive
ui.mind.p2: firmly supportive
ui.status.ok: well
ui.status.sick: sick
ui.status.slacking: slacking
ui.status.dead: dead
ui.status.left: left
ui.mark.criticized: criticized
ui.mark.model: model worker
ui.mark.confined: confined
ui.ending: "Ending: {titleKey}"
ui.ending.day: "Day {day}: life in the shaft ends here."
ui.offer.council: "Council day: you may sign one decision:"
ui.offer.arrivals: "{count} people at the entrance:"
ui.offer.arrival: "  {nameKey} ({archetypeKey})"
ui.offer.lottery: "The lot fell on {name}. Does it count?"
ui.offer.nightTalk: "Night has fallen. Talk with whom?"
ui.action.skipEngineering: No engineering today
ui.action.dig: "Dig tunnel {tunnel} ({crew} people)"
ui.action.reinforce: "Reinforce {slot}"
ui.action.build: "Build {roomKey} in {slot}"
ui.action.assign: Go to work as assigned
ui.action.sign: "Sign \\"{titleKey}\\""
ui.action.signTarget: "Sign \\"{titleKey}\\", about {name}"
ui.action.arrivals.accept: Open the door and take them in
ui.action.arrivals.refuse: Keep the door shut
ui.action.nightTalk.none: Talk with nobody tonight
ui.action.nightTalk: "Talk with {name}"
ui.action.lottery.honor: It counts
ui.action.lottery.redraw: Not this time, draw again
ui.action.target: "{label}: {name}"
ui.assign.title: "Today's work:"
ui.assign.line: "  {n}. {nameKey} → {job}{ot}"
ui.assign.rest: rest
ui.assign.out: out of the shaft
ui.assign.ot: " (overtime)"
ui.assign.study: "Study session: {onKey}"
ui.assign.sortieCount: "Lottery: {count} people out"
ui.assign.help: "Edit: resident-number slot (or rest); ot resident-number toggles overtime; study toggles the session; Enter confirms."
ui.assign.helpSortie: "out resident-number: send them out, again to cancel."
ui.assign.helpLottery: "out count: how many to draw by lot, 0 cancels."
ui.assign.problem: "Cannot assign like that: {reason}"
ui.assign.bad: "Unknown command."
ui.on: "on"
ui.off: "off"
ui.prompt.choose: "Enter a number (q to quit): "
ui.prompt.invalid: "Enter a number from 1 to {max}."
ui.prompt.assign: "Assignment command (Enter confirms, q quits): "
ui.quit: "Quit. Saved to {path}; continue with --load."
ui.saved: "Saved: {path}"
ui.load.mismatch: "Cannot load: the save was made with content {saved}, the current content is {current}. Replaying it after a content change would take another branch."
ui.log.bad: "! {text}"
ui.log.good: "+ {text}"
ui.log.info: "· {text}"
ui.join.comma: ", "
ui.join.semi: "; "
ui.join.names: ", "
ui.option: "  {n}) {label}"
ui.offer.eventTitle: "[{title}]"
ui.offer.councilTitle: "  {titleKey}"
ui.offer.councilBody: "    {bodyKey}"
ui.noActions: "No action is possible now; the game stops here. Please send the save to the author."
ui.usage: "Usage: npm run play -- --seed <integer> to start; npm run play -- --load saves/<file>.json to continue."
ui.quit.unsaved: "Quit before the first step; nothing was saved."
ui.load.missing: "Cannot load: no save file at {path}."
ui.load.badJson: "Cannot load: {path} is not valid JSON."
ui.load.notSave: "Cannot load: {path} is not a save of this game."
ui.load.replayFailed: "Cannot load: action {n} in {path} cannot be replayed ({reason}). The save may be edited or corrupt."
assign.problem.cannotWork: "{nameKey} cannot work today."
assign.problem.fanUnreachable: "No tunnel reaches the fan room at {slot} from the entrance yet."
assign.problem.notExposed: "{slot} has not been dug out."
assign.problem.noWorkstation: "{slot} has no free workstation."
assign.problem.childRoom: "{nameKey} is a child and cannot work in {slot}."
assign.problem.overtimeTwice: "{nameKey} is down for overtime twice."
assign.problem.overtimeNoJob: "{nameKey} has no job, so no overtime."
assign.problem.noSortie: "Without the strike team decision nobody can go out."
assign.problem.sortieMax: "At most {max} people can go out at once."
assign.problem.noLottery: "Without the lottery decision there is no draw."
assign.problem.sortieExclusive: "Name the people going out or draw lots, not both."
assign.problem.sortieCount: "The lottery takes 1 to {max} people."
assign.problem.sortieTwice: "{nameKey} is listed to go out twice."
assign.problem.sortieCannotWork: "{nameKey} cannot go out today."
assign.problem.sortieChild: "{nameKey} is a child and cannot go out."
assign.problem.sortieHasJob: "{nameKey} already has a job and cannot also go out."
assign.problem.labour: "{need} people assigned, but only {have} can work today."
assign.problem.adultLabour: "{need} adults assigned, but only {have} adults can work today."
ui.resident.specialties: " Skills: {list}"
ui.resident.traits: " Traits: {list}"
ui.resident.relations: " Ties: {list}"
ui.relation.kin: "kin of {name}"
ui.relation.mentor: "master/apprentice of {name}"
ui.relation.mutualAid: "mutual-aid group with {name}"
ui.relation.feud: "feud with {name}"
ui.specialty.planting: planting
ui.specialty.broadcast: broadcasting
ui.specialty.clerk: clerical work
ui.specialty.medic: medicine
ui.specialty.mechanic: mechanics
ui.specialty.labor: heavy labour
ui.offer.arrival.sick: " [sick]"
ui.offer.arrival.child: " [child]"
ui.map: "Blueprint:"
ui.map.slot: "  {slot} layer {layer} {sizeKey} {rockKey} {where}{disabled}"
ui.map.empty: empty
ui.map.unreached: (not reached yet)
ui.map.tunnels: "Tunnels to dig: {list}"
ui.map.tunnelTo: "{tunnel} to {slot}"
ui.map.tunnelLink: "{tunnel} (both ends reached: a shortcut)"
ui.map.halfDug: " (half dug)"
ui.map.fan.reachable: "Fan room: a tunnel reaches it, it can be serviced."
ui.map.fan.unreachable: "Fan room: no tunnel reaches it yet, nobody can service it."
ui.map.shelterHint: "Old blueprint: there is an old air-raid shelter on layer {layer}."
ui.size.small: small
ui.size.medium: medium
ui.size.large: large
ui.rock.loess: loess
ui.rock.hard: hard rock
ui.rock.seep: seep
ui.rock.loose: loose rock
ui.rock.cave: natural cave
ui.rock.oldShelter: old shelter
ui.rock.unknown: unknown rock
`,"../content/i18n/zh.yaml":`map.huangtushan.name: 黄土山
room.entrance.name: 井口与传达室
room.canteen.name: 大食堂
room.dorm.name: 宿舍
room.fan.name: 风机房
room.mushroom.name: 蘑菇房与豆芽房
room.granary.name: 储粮洞
room.workshop.name: 机修车间
room.bike.name: 蹬车发电房
room.radio.name: 广播室
room.study.name: 学习室
room.clinic.name: 卫生所
room.militia.name: 民兵值班室
name.elder.chen: 老陈
name.elder.zhou: 老周
name.elder.yang: 老杨
name.elder.zhao: 老赵
name.elder.sun: 老孙
name.elder.ma: 老马
name.elder.guo: 老郭
name.elder.he: 老何
name.elder.tian: 老田
name.elder.feng: 老冯
name.elder.cao: 老曹
name.elder.qin: 老秦
name.adult.li: 小李
name.adult.liu: 大刘
name.adult.wang: 小王
name.adult.zhang: 大张
name.adult.wu: 小吴
name.adult.hu: 小胡
name.adult.lin: 小林
name.adult.song: 大宋
name.adult.xu: 小徐
name.adult.gao: 大高
name.adult.han: 小韩
name.adult.deng: 小邓
name.adult.pan: 大潘
name.adult.luo: 小罗
name.child.xiaoman: 小满
name.child.shitou: 石头
name.child.dongdong: 冬冬
name.child.niuniu: 妞妞
name.child.tiezhu: 铁柱
name.child.chunsheng: 春生
name.child.xiaoyan: 小燕
name.child.maodan: 毛蛋
name.child.hongxing: 红星
name.child.xiaoqiang: 小强
name.child.lingling: 玲玲
name.child.pangpang: 胖胖
archetype.oldSecretary.name: 老支书
archetype.oldSecretary.outfit: 洗白的旧军装，没有领章，肩上披棉大衣
archetype.militiaLeader.name: 民兵排长
archetype.militiaLeader.outfit: 军绿上衣、武装带、解放鞋，红袖章
archetype.announcer.name: 广播员
archetype.announcer.outfit: 白衬衫、蓝裤子、两条麻花辫
archetype.barefootDoctor.name: 赤脚医生
archetype.barefootDoctor.outfit: 蓝布衫外罩白大褂，草帽挂在背后
archetype.masterWorker.name: 老工人师傅
archetype.masterWorker.outfit: 劳动布背带工装、鸭舌帽
archetype.technician.name: 技术员
archetype.technician.outfit: 灰中山装、套袖、黑框眼镜
archetype.educatedYouth.name: 知青
archetype.educatedYouth.outfit: 军绿上衣、白球鞋
archetype.cook.name: 炊事员
archetype.cook.outfit: 白围裙、白帽、套袖
archetype.storekeeper.name: 保管员
archetype.storekeeper.outfit: 蓝中山装、套袖
archetype.grandma.name: 老奶奶
archetype.grandma.outfit: 斜襟蓝布褂、发髻、布鞋
archetype.oldFarmer.name: 老农
archetype.oldFarmer.outfit: 对襟黑棉袄，头上扎白毛巾
archetype.redGuardChild.name: 红小兵
archetype.redGuardChild.outfit: 白衬衫、蓝裤子、小军帽，红领巾
trait.stubborn.name: 认死理
trait.tightLipped.name: 嘴严
trait.warmHearted.name: 热心肠
trait.proud.name: 好面子
trait.timid.name: 胆小
trait.protective.name: 护犊子
trait.peacemaker.name: 老好人
trait.activist.name: 积极分子
log.dig.halfway: "{tunnel} 遇上硬岩，挖了一半，明天接着挖。"
log.dig.done: "{tunnel} 挖通了。"
log.oldShelter.found: "【占位】{slot} 挖出一处旧防空洞，里面的洞室还能用。墙上有前人留下的字。"
log.build.done: "{slot} 建成了{roomKey}。"
log.reinforce.done: "{slot} 加固好了。"
log.collapse: "{slot} 塌方了，洞室停用 {days} 天。"
log.collapse.injury: "{nameKey} 在 {slot} 被砸伤了。"
log.power.fanOff: "没有电，风机停转了。"
log.power.dark: "电不够，照明断了，井里一片漆黑。"
log.power.roomOff: "电不够，{slot} 的{roomKey}停工了。"
log.food.hungry: "{nameKey} 今天没吃饱。"
log.beds.tunnel: "{nameKey} 没分到床位，今晚睡在坑道里。"
log.accident: "{nameKey} 在 {slot} 干活时出了事故，受了伤。"
log.study: "开了学习会，觉悟 +{zeal}。"
log.radio: "广播室播了一天，希望 +{hope}。"
log.power.fanDisabled: "风机房塌方停用，风机停转了。"
log.breakdown.slack: "{nameKey} 撑不住了，撂下活计，接下来两天不上工。"
log.breakdown.sick: "{nameKey} 撑不住了，一头病倒。"
log.breakdown.hoard: "{nameKey} 撑不住了，偷偷藏起了几份口粮。"
log.breakdown.poster: "{nameKey} 撑不住了，在食堂墙上贴了一张大字报。"
log.breakdown.leave: "{nameKey} 撑不住了，收拾铺盖出了井。"
log.breakdown.riot: "{nameKey} 撑不住了，带头闹了起来。"
log.breakdown.standUp: "{nameKey} 到了极限，却站出来给大家鼓劲。"
log.outburst: "憋着的话一下子全说出来了，每个人都露出了真实的想法。"
log.sick: "{nameKey} 病倒了。"
log.recovered: "{nameKey} 的病好了，能上工了。"
log.death.health: "{nameKey} 没能挺过去。"
log.death.oxygen: "{nameKey} 在憋闷的洞里断了气。"
log.death.suffocated: "井里的空气太稀，{nameKey} 没能缓过来。"
log.death.food: "{nameKey} 饿死了。"
log.giveUp.leave: "{nameKey} 看不到盼头，走出了井口。"
log.giveUp.slack: "{nameKey} 看不到盼头，躺着不肯起来。"
log.leave: "{nameKey} 离开了竖井。"
decision.potluck.title: "井委会决议：吃大锅饭"
decision.potluck.body: "全井口粮一律平均，不论干多干少。三天以后，干得最多的那几个人会慢慢松下劲来，产出减一成半。"
decision.workpoints.title: "井委会决议：按工分吃饭"
decision.workpoints.body: "多劳多得，全井产出加一成半。粮食不够时，工分低的先挨饿，老人和孩子排在最后；大家的希望一天天往下掉。"
decision.elderGiveUp.title: "井委会决议：老弱让粮"
decision.elderGiveUp.body: "老人每顿只领半份，省下的口粮留给干活的人。让粮的是具体的人，他们的压力每天都在加重。"
decision.bitterMeal.title: "井委会决议：吃忆苦饭"
decision.bitterMeal.body: "定期吃野菜糠饭，全井用粮减一成，觉悟每天上升。希望每天下降，孩子更容易生病。"
decision.bigBattle.title: "井委会决议：开展大会战"
decision.bigBattle.body: "连续三天全井产出翻倍。之后两天人人疲惫，产出只剩七成，事故也会变多。"
decision.threeShifts.title: "井委会决议：实行三班倒"
decision.threeShifts.body: "一半人白天睡觉，床位够用一倍，耗氧减少。能同时上工的人少了一半，一家人见不上面，人人压力加重。"
decision.dailyReading.title: "井委会决议：坚持天天读"
decision.dailyReading.body: "每天学习一小时，觉悟稳步上升。少了一小时的工，嘴上说的和心里想的差得更远。"
decision.model.title: "井委会决议：树立典型"
decision.model.body: "选一名先进上光荣榜，全井觉悟和希望上升。这个人从此每天压力加重；他要是倒下，全井跟着泄气。"
decision.posterBoard.title: "井委会决议：开辟大字报栏"
decision.posterBoard.body: "坑道里开一面墙，谁都可以贴意见，不满有了出口。贴上去的话可能对着某个人，也可能对着你。"
decision.patrol.title: "井委会决议：组织民兵巡逻"
decision.patrol.body: "每天抽一个劳力巡逻，偷粮私藏的事会少很多。夜里查铺，你能找人谈心的晚上也少了一半。"
decision.denunciation.title: "井委会决议：召开批判会"
decision.denunciation.body: "点名批判一人，全井的不满当场压下去。被批判的人永远背着这个名声，亲友和他断绝往来；全井人的心里话从此藏得更深，往后五天希望不断下降。"
decision.strikeTeam.title: "井委会决议：成立突击队"
decision.strikeTeam.body: "可以派一两个人出井，找滤芯和吃的。报名的总是最能干的人，每次出去都有人可能回不来。"
decision.lottery.title: "井委会决议：抽签出井"
decision.lottery.body: "出井的人由抽签决定，人人机会均等。抽到孩子的家长时，要由你决定作不作数。"
decision.digDeep.title: "井委会决议：深挖洞"
decision.digDeep.body: "加快掘进，硬岩两个人一天就能打通。松土洞室塌方的危险随之增加。"
decision.famineReserve.title: "井委会决议：储备荒粮"
decision.famineReserve.body: "当即把两成存粮封存，此后每天的收成也封存两成，留到最后用。眼下就有人要少吃一口。"
log.sign: "井委会签发了决议：{titleKey}。"
log.model.fall: "典型 {nameKey} 倒下了，全井的心气跟着垮了一截。"
log.lottery.drawn: "抽签抽中了 {nameKey}，今天出井。"
log.lottery.redraw: "抽中的 {nameKey} 这回不算，重新抽签。底下有人在议论。"
log.sortie.back: "{nameKey} 从地面回来了，带回 {food} 份粮食和滤芯，风机效率 +{fan}。"
log.sortie.lost: "{nameKey} 出井以后，再也没有回来。"
combo.canteenGranary.name: 粮仓直通
combo.radioStudy.name: 喇叭课堂
combo.bikeDorm.name: 蹬车歇脚
combo.clinicMushroom.name: 药膳
combo.militiaGranary.name: 看粮
log.combo.formed: "{nameKey} 联通起来了，这一对洞室开始互相照应。"
event.evt_fan_noise.title: "风机异响"
event.evt_fan_noise.text: "半夜，风机房传来咔啦咔啦的响声，一阵紧一阵松，整条坑道都听得见。{resident} 披着棉大衣坐起来，说这声音不对。值班制度上写着，夜里不许擅自动机器。"
event.evt_fan_noise.send: "派 {resident} 去看"
event.evt_fan_noise.ignore: "按值班制度，等天亮再说"
event.evt_radio_silence.title: "电台没声了"
event.evt_radio_silence.text: "到了约好的钟点，兄弟井的电台没有呼叫，收报机里只剩沙沙声。{resident} 守了一夜，天亮时把空白的记录本放到你桌上。"
event.evt_radio_silence.tell: "如实告诉大家"
event.evt_radio_silence.hide: "先压着不说"
event.evt_mushroom_mold.title: "菌床发霉"
event.evt_mushroom_mold.text: "两排菌床长了黑毛。{resident} 说挑一挑还能吃，愿意自己先吃给大家看。"
event.evt_mushroom_mold.burn: "全部烧掉"
event.evt_mushroom_mold.sort: "让 {resident} 挑着吃"
event.evt_short_scale.title: "账上差了半斤"
event.evt_short_scale.text: "盘库的时候，储粮洞的账上差了半斤。钥匙一直在 {resident} 身上。{resident} 说是老鼠啃的，指了指墙角的几粒老鼠屎。"
event.evt_short_scale.audit: "当众对账"
event.evt_short_scale.let: "算了，记在老鼠头上"
event.evt_short_scale_again.title: "账又对不上"
event.evt_short_scale_again.text: "又盘了一次库，这回差了一斤。{resident} 没再提老鼠，站在麻袋垛边上，一直低着头。"
event.evt_short_scale_again.remove: "收了 {resident} 的钥匙"
event.evt_short_scale_again.guard: "钥匙不收，派人轮流守仓"
event.evt_night_bun.title: "半夜少了个窝头"
event.evt_night_bun.text: "早上蒸笼里少了一个窝头，面袋子的口也松了。炊事员说，半夜看见 {resident} 在食堂门口转。"
event.evt_night_bun.name: "开会点名"
event.evt_night_bun.talk: "私下找来谈"
event.evt_hidden_sack.title: "【占位】铺底下的口袋"
event.evt_hidden_sack.text: "【占位】查铺时在 {resident} 的铺底下翻出一小袋炒面。"
event.evt_hidden_sack.seize: "【占位】收缴充公"
event.evt_hidden_sack.blind: "【占位】放回去，装没看见"
event.evt_child_question.title: "地面上什么样"
event.evt_child_question.text: "午饭时，{resident} 家的孩子问：地面上现在是什么样？长桌两边的人都放下了搪瓷碗。"
event.evt_child_question.spring: "说开春就能上去"
event.evt_child_question.truth: "照实说"
event.evt_broadcast_typo.title: "广播念错一个字"
event.evt_broadcast_typo.text: "早广播里，{resident} 把稿子上的一个字念错了，全井都听见了。午饭时已经有人在学着念。"
event.evt_broadcast_typo.selfCrit: "让 {resident} 写检查"
event.evt_broadcast_typo.laugh: "一笑了之"
event.evt_blackboard_flower.title: "黑板报上的花"
event.evt_blackboard_flower.text: "这期黑板报轮到 {resident} 出。上面画了一朵花，一句标语也没写，路过的人都停下来看。"
event.evt_blackboard_flower.praise: "表扬"
event.evt_blackboard_flower.criticize: "批评"
event.evt_blackboard_flower.ignore: "装作没看见"
event.evt_filter_vs_amp.title: "【占位】拆扩音机修滤芯"
event.evt_filter_vs_amp.text: "【占位】{resident} 说能修好一个滤芯，可得拆掉广播室的扩音机。"
event.evt_filter_vs_amp.strip: "【占位】拆"
event.evt_filter_vs_amp.keep: "【占位】不拆"
event.evt_sprouts_extra.title: "【占位】多发一茬豆芽"
event.evt_sprouts_extra.text: "【占位】{resident} 想把歇班的时间也搭进去，多发一茬豆芽。"
event.evt_sprouts_extra.yes: "【占位】同意"
event.evt_sprouts_extra.no: "【占位】不行，该歇就歇"
event.evt_night_cough.title: "夜里的咳嗽"
event.evt_night_cough.text: "{resident} 咳了一宿，一声接一声，像要把肺咳出来。同一个洞里的人翻来覆去睡不着，天亮时有人小声嘀咕：别是痨病吧。"
event.evt_night_cough.separate: "让 {resident} 搬去坑道里睡"
event.evt_night_cough.stay: "不挪窝，大伙同吃同住"
event.evt_birthday.title: "生日"
event.evt_birthday.text: "今天是 {resident} 的生日。炊事员悄悄来问，能不能给 {resident} 下一碗面条，卧个鸡蛋——过生日嘛，老规矩。"
event.evt_birthday.extra: "下碗长寿面"
event.evt_birthday.same: "照常打饭，不搞特殊"
event.evt_letter_home.title: "寄不出的信"
event.evt_letter_home.text: "{resident} 给地面上的家里人写了一封信，没有地方寄，问能不能在熄灯前的广播里念一遍。"
event.evt_letter_home.file: "收进档案"
event.evt_letter_home.read: "让 {resident} 念出来"
event.evt_rat_nest.title: "【占位】粮垛里的老鼠窝"
event.evt_rat_nest.text: "【占位】{resident} 在麻袋垛底下掏出一窝老鼠。下面几袋都被啃过。"
event.evt_rat_nest.sift: "【占位】停工一天全井翻粮"
event.evt_rat_nest.poison: "【占位】让 {resident} 下药"
event.evt_dig_bones.title: "【占位】挖出旧骨头"
event.evt_dig_bones.text: "【占位】掘进时 {resident} 一镐下去，刨出几根旧骨头。"
event.evt_dig_bones.rebury: "【占位】停下来重新埋好"
event.evt_dig_bones.quiet: "【占位】不声张，接着挖"
event.evt_ration_beg.title: "【占位】省下来的一口"
event.evt_ration_beg.text: "【占位】{resident} 每顿都把半个窝头塞给隔壁铺的孩子。"
event.evt_ration_beg.allow: "【占位】由着 {resident}"
event.evt_ration_beg.forbid: "【占位】一人一份，谁也不许让"
event.evt_bunk_quarrel.title: "一床被子"
event.evt_bunk_quarrel.text: "宿舍里，{resident} 和上铺为一床被子吵到后半夜。被子是两个人轮着盖的，谁也说不清昨晚该轮到谁，一洞的人都没睡好。"
event.evt_bunk_quarrel.swap: "给 {resident} 换个铺"
event.evt_bunk_quarrel.both: "各打五十大板"
event.evt_stale_air.title: "【占位】坑道里发闷"
event.evt_stale_air.text: "【占位】最里头的洞室闷得人头疼。{resident} 说可以去手摇风箱顶一阵。"
event.evt_stale_air.lamps: "【占位】熄掉一半的灯"
event.evt_stale_air.crank: "【占位】让 {resident} 去摇"
event.evt_vise_broken.title: "台钳裂了"
event.evt_vise_broken.text: "机修车间的台钳裂了一道缝，夹不住活了。{resident} 蹲在工具墙底下看了半天，说不用等零件，自力更生，熬一夜就能焊上。"
event.evt_vise_broken.wait: "先停着，等零件"
event.evt_vise_broken.overnight: "让 {resident} 连夜焊"
event.evt_old_song.title: "【占位】哼老歌"
event.evt_old_song.text: "【占位】{resident} 干活时哼起一支老歌，旁边几个人跟着哼。"
event.evt_old_song.stop: "【占位】制止"
event.evt_old_song.sing: "【占位】跟着唱"
event.evt_extra_ladle.title: "多给了一勺"
event.evt_extra_ladle.text: "今天轮到 {resident} 帮灶打饭。有人看见 {resident} 给相熟的人多打了一勺。排在后面的人端着空碗，都看着你。"
event.evt_extra_ladle.check: "当众查问"
event.evt_extra_ladle.drop: "不追究"
event.evt_seep_water.title: "坑道渗水"
event.evt_seep_water.text: "新挖的那段坑道，洞壁往外渗水，一摸一手凉。{resident} 说与其堵，不如顺着挖条小沟，把水引去浇菌床，变害为利。"
event.evt_seep_water.plug: "让 {resident} 去堵上"
event.evt_seep_water.divert: "挖沟引水，浇菌床"
event.evt_seep_flood.title: "菌床泡了"
event.evt_seep_flood.text: "引来的水越渗越多，小沟兜不住，菌床泡了一半，豆芽缸里也进了泥汤。{resident} 挽起裤腿，说趁水还没漫开，还能抢出一些。"
event.evt_seep_flood.abandon: "泡了的不要了"
event.evt_seep_flood.salvage: "让 {resident} 下水去抢"
event.evt_potluck_slacker.title: "【占位】干多干少一个样"
event.evt_potluck_slacker.text: "【占位】吃大锅饭以后，{resident} 干活慢了下来。有人说，反正一样吃。"
event.evt_potluck_slacker.name: "【占位】当众点名"
event.evt_potluck_slacker.let: "【占位】不管"
event.evt_workpoints_hungry.title: "【占位】工分不够"
event.evt_workpoints_hungry.text: "【占位】{resident} 这几天工分最少，饭盒里只剩个底。"
event.evt_workpoints_hungry.topUp: "【占位】偷偷补一份"
event.evt_workpoints_hungry.rule: "【占位】按章程办"
event.evt_elder_faint.title: "让粮的人倒下了"
event.evt_elder_faint.text: "定了老弱让粮以后，{resident} 每顿只领半份。今天去上工的路上，{resident} 扶着坑道壁慢慢坐了下去，脸色发灰，叫了好几声才应。"
event.evt_elder_faint.feed: "给 {resident} 补一顿"
event.evt_elder_faint.help: "扶回铺上躺着"
event.evt_bitter_child.title: "咽不下的忆苦饭"
event.evt_bitter_child.text: "又到吃忆苦饭的日子。{resident} 家里的孩子吃了两口糠饭就吐了，{resident} 端着剩下的半碗来找你。"
event.evt_bitter_child.exempt: "孩子这顿免了"
event.evt_bitter_child.same: "大人孩子一样吃"
event.evt_bigbattle_injury.title: "砸了手"
event.evt_bigbattle_injury.text: "大会战，人人都憋着一股劲。{resident} 抡锤抡得胳膊发软，一锤砸在自己左手上，指甲盖当场就黑了。"
event.evt_bigbattle_injury.rest: "让 {resident} 歇着养伤"
event.evt_bigbattle_injury.onward: "轻伤不下火线"
event.evt_shift_family.title: "凑不到一张桌上"
event.evt_shift_family.text: "三班倒以后，{resident} 跟平日里最亲近的几个人班全错开了：一个刚下班，一个正上工，还有一个在睡。三天了，几个人没在一张桌上吃过一顿饭。"
event.evt_shift_family.swap: "给 {resident} 调班"
event.evt_shift_family.keep: "班表不能动"
event.evt_reading_doze.title: "学习会上打瞌睡"
event.evt_reading_doze.text: "天天读的时候，{resident} 坐在后排睡着了，头一点一点的。旁边的人举了手，领读的停了下来。"
event.evt_reading_doze.criticize: "当场批评"
event.evt_reading_doze.sleep: "让 {resident} 回去睡"
event.evt_model_tired.title: "不肯歇班"
event.evt_model_tired.text: "井里树了典型以后，{resident} 一心想上光荣榜，连着三天没歇班。眼睛熬得通红，端碗的手直抖。"
event.evt_model_tired.rest: "劝 {resident} 歇一天"
event.evt_model_tired.onward: "接着干，给大家做榜样"
event.evt_poster_aimed.title: "大字报点了名"
event.evt_poster_aimed.text: "大字报栏上新贴了一张，墨还没干，点名说 {resident} 干活挑轻的、打饭挑稠的。{resident} 在栏前站了一会儿，什么也没说。"
event.evt_poster_aimed.tear: "撕下来"
event.evt_poster_aimed.keep: "留着"
event.evt_patrol_catch.title: "巡逻抓了个现行"
event.evt_patrol_catch.text: "后半夜，巡逻的民兵打着手电查到储粮洞，正撞见 {resident} 蹲在门口，怀里揣着小半袋玉米面。民兵把人带到值班室，等你发话。"
event.evt_patrol_catch.public: "开现场会，当众处理"
event.evt_patrol_catch.spare: "下不为例，放过这一回"
event.evt_strike_volunteer.title: "第三次报名"
event.evt_strike_volunteer.text: "突击队又要出井了。{resident} 第三次在报名表上按了手印，说革命工作抢着干。{resident} 的母亲找到你屋里，什么也没说，就站在门口不肯走。"
event.evt_strike_volunteer.go: "批了，让 {resident} 去"
event.evt_strike_volunteer.other: "这回换别人去"
event.evt_strike_return.title: "带回来的东西"
event.evt_strike_return.text: "突击队回来了。{resident} 卸下背包，除了干粮，里头还塞着一顶别人的帽子，帽檐磨得发白。问起外面，{resident} 半天没吭声。"
event.evt_strike_return.keep: "东西收下，什么也别问"
event.evt_strike_return.tell: "让 {resident} 讲讲外面"
event.evt_activist_report.title: "举报邻铺"
event.evt_activist_report.text: "{resident} 来报告：邻铺的人在褥子底下藏了干粮，用手绢包着。"
event.evt_activist_report.seize: "挨铺搜一遍"
event.evt_activist_report.shush: "叫 {resident} 别多事"
event.evt_peacemaker_cover.title: "替人顶错"
event.evt_peacemaker_cover.text: "食堂打翻了一锅粥。{resident} 说是自己碰的，可当时站在灶台边的不是 {resident}，大家都知道。"
event.evt_peacemaker_cover.accept: "记在 {resident} 头上"
event.evt_peacemaker_cover.truth: "查清楚是谁"
event.evt_protective_child.title: "不让孩子下菌房"
event.evt_protective_child.text: "{resident} 不许自家孩子再去蘑菇房，说里头又潮又闷，孩子夜里一直咳。蘑菇房本来就缺人手。"
event.evt_protective_child.yield: "依了 {resident}"
event.evt_protective_child.insist: "孩子也得干"
event.evt_proud_refuse.title: "不肯吃药"
event.evt_proud_refuse.text: "{resident} 发烧好几天了，照样上工。送去的药原样放在床头，一片没动。"
event.evt_proud_refuse.force: "当众劝吃药"
event.evt_proud_refuse.let: "随 {resident} 去"
event.evt_stubborn_old_way.title: "老法子种菌"
event.evt_stubborn_old_way.text: "{resident} 认定老法子出菇多，把墙上贴的种菌规程揭下来，垫了菌床。别人照着规程干了半个月，都等着看你怎么说。"
event.evt_stubborn_old_way.listen: "听 {resident} 的"
event.evt_stubborn_old_way.rule: "照规程来"
event.evt_tightlipped_secret.title: "知道是谁"
event.evt_tightlipped_secret.text: "井里又丢了粮。大家都说那天夜里 {resident} 起来过，准看见了是谁，可 {resident} 一个字也不吐，问急了就一句：“我啥也没看见。”"
event.evt_tightlipped_secret.press: "叫 {resident} 交代清楚"
event.evt_tightlipped_secret.drop: "不问了，这事到此为止"
event.evt_timid_dark.title: "不敢下风机房"
event.evt_timid_dark.text: "夜里轮到 {resident} 去风机房检修。{resident} 站在坑道口，手电照不到头，脚就是迈不动。"
event.evt_timid_dark.swap: "换个人去"
event.evt_timid_dark.send: "非去不可"
event.evt_warm_share.title: "【占位】分给病号"
event.evt_warm_share.text: "【占位】{resident} 把自己的口粮分了一半给病号。"
event.evt_warm_share.allow: "【占位】由着 {resident}"
event.evt_warm_share.stop: "【占位】制止"
log.arrivals.accepted: "井口收下了 {count} 个外来的人。"
log.arrivals.overCap: "井里住不下了，还有 {count} 个人没能收下，只好请他们另找去处。"
log.arrivals.refused: "井口没有开门，{count} 个外来的人转身走了。"
diary.plain: "{nameKey}的日记：今天没什么可记的。灯好像又暗了一点。"
diary.easy: "{nameKey}的日记：今天睡得踏实，梦见地面上晒被子。"
diary.tired: "{nameKey}的日记：腰酸。数了数日子，还早。"
diary.sleepless: "{nameKey}的日记：夜里老醒，总听见顶上往下掉土。"
diary.breaking: "{nameKey}的日记：我快撑不住了，谁也别来跟我说话。"
diary.believer: "{nameKey}的日记：咬咬牙就过去了，这井里的人我信得过。"
diary.hopeful: "{nameKey}的日记：大家都还肯干，有干头就有盼头。"
diary.goingAlong: "{nameKey}的日记：开会时我也举了手。举就举吧。"
diary.grudging: "{nameKey}的日记：嘴上不说，心里不服。凭什么总是我们。"
diary.bitter: "{nameKey}的日记：这井迟早要出事，我得给自己留条后路。"
diary.hungry: "{nameKey}的日记：肚子叫了一宿。窝头掰成三块吃，还是不够。"
diary.tunnel: "{nameKey}的日记：坑道里潮，一翻身就是一脖子土。"
diary.loss: "{nameKey}的日记：人没了。他那双鞋我收起来了，谁也不给。"
diary.hungryTense: "{nameKey}的日记：饿得眼发花，看谁碗里都比我多。"
diary.coldHungry: "{nameKey}的日记：又冷又饿，躺在坑道里数滴水。"
diary.lossBitter: "{nameKey}的日记：人没了，会上一句话就揭过去了。我记着。"
diary.brave: "{nameKey}的日记：累是真累，可不能让别人看出来。"
diary.rumor: "{nameKey}的日记里还有一句：我看{otherNameKey}嘴上说一套，心里想的是另一套。"
disaster.radiation.forecast: "广播里传来气象警报：{days} 天后有辐射尘暴过境，各井做好封井准备。"
disaster.radiation.s1: "尘暴就要到了。井口外还能抢出最后一趟物资，也可以现在就关门。"
disaster.radiation.s1.sortieOnce: "派人出井，再抢运一趟"
disaster.radiation.s1.sealEarly: "不等了，提前封门"
disaster.radiation.s2: "井门封死了，接下来几天不能换气。氧气要省着用。"
disaster.radiation.s2.gatherDeep: "全体集中到最深的洞室，少动少喘气"
disaster.radiation.s2.stopWorkshops: "停掉车间，把电省给风机"
disaster.radiation.s3: "尘暴过去了。得有人先去开门看看外面。"
disaster.radiation.s3.chooseOpener: "指定一个人去开门"
disaster.radiation.s3.drawLots: "抽签决定"
ending.redFlag.title: "红旗出井"
ending.redFlag.card: "一张奖状，红框金字：全井同志团结一心，无一减员。"
ending.noTruth.title: "没有人说真话的井"
ending.noTruth.card: "一份措辞完美的工作总结。每个人都签了名，每句话都挑不出毛病。"
ending.recall.title: "改选"
ending.recall.card: "一张大字报，墨迹未干。井委会的名字被一笔划掉了。"
ending.lastBlackboard.title: "最后一期黑板报"
ending.lastBlackboard.card: "一张黑板报的照片。粉笔字歪歪扭扭，是老人和孩子一起写的。"
ending.sisterWell.title: "兄弟井来电"
ending.sisterWell.card: "一面锦旗，兄弟井送来的：患难与共。"
ending.radioSilent.title: "广播停了"
ending.radioSilent.card: "一张空白的广播稿。"
ending.survivors.title: "活下来的人"
ending.survivors.card: "一张集体合影。前排有几个空位，没有人去补。"
log.disaster.foodReleased: "灾难日到了，锁着的 {food} 份备荒粮拿了出来。"
log.disaster.sortie: "{nameKey} 出井抢运，带回 {food} 份粮食。"
log.disaster.sortie.nobody: "井里已经没有能出井的人了。"
log.disaster.sortie.death: "{nameKey} 没能赶在尘暴前回来。"
log.disaster.sealEarly: "井门提前封上了。门外的东西，只能不要了。"
log.disaster.gatherDeep: "全井的人挤进了最深的洞室。"
log.disaster.stopWorkshops: "车间停了，电都省给了风机。"
log.disaster.seal.oxygen: "封井 {days} 天，需要氧气 {need}，风机补上 {fan}，缺 {missing}。"
log.disaster.seal.death: "{nameKey} 没能熬过封井的日子。"
log.disaster.seal.food: "封井 {days} 天吃掉 {food} 份粮食，还缺 {short} 份。"
log.disaster.opener: "{nameKey} 去开了井门。"
log.disaster.opener.death: "{nameKey} 开门之后就倒下了，再没起来。"
ui.header: "======== 第 {day} 天 · {phaseKey} ========"
ui.phase.engineering: 工程
ui.phase.assign: 派工
ui.phase.event: 事件
ui.phase.council: 议事
ui.phase.arrivals: 外来人员
ui.phase.nightTalk: 夜谈
ui.phase.disaster: 灾难
ui.phase.ended: 结局
ui.battery: "蓄电池还剩 {days} 天"
ui.resources: "粮食 {food}（封存 {locked}）  氧气 {oxygen}/{cap}  风机效率 {fan}%"
ui.bars: "希望 {hope}  不满 {discontent}  觉悟 {zeal}"
ui.slots: "洞室：{list}"
ui.slot.room: "{slot} {roomKey}"
ui.slot.empty: "{slot} 空洞"
ui.slot.disabled: "（停用 {days} 天）"
ui.signed: "已签决议：{list}"
ui.residents: "居民："
ui.resident: "  {n}. {nameKey}（{archetypeKey}） 健康 {health} 压力 {stress} 表态：{stanceKey}"
ui.resident.inner: " 心里话：{innerKey}"
ui.resident.status: " [{statusKey}]"
ui.gone.dead: "去世：{list}"
ui.gone.left: "出走：{list}"
ui.mind.n2: 坚决反对
ui.mind.n1: 有怨言
ui.mind.0: 随大流
ui.mind.p1: 拥护
ui.mind.p2: 坚决拥护
ui.status.ok: 正常
ui.status.sick: 病倒
ui.status.slacking: 怠工
ui.status.dead: 去世
ui.status.left: 出走
ui.mark.criticized: 挨过批判
ui.mark.model: 典型
ui.mark.confined: 关禁闭
ui.ending: "结局：{titleKey}"
ui.ending.day: "第 {day} 天，井里的日子到此为止。"
ui.offer.council: "今天开议事会，可以签发一项决议："
ui.offer.arrivals: "井口外来了 {count} 个人："
ui.offer.arrival: "  {nameKey}（{archetypeKey}）"
ui.offer.lottery: "抽签抽中了 {name}。这一签作不作数？"
ui.offer.nightTalk: "夜深了。找谁谈谈心？"
ui.action.skipEngineering: 今天不动工
ui.action.dig: "挖坑道 {tunnel}（{crew} 人）"
ui.action.reinforce: "加固 {slot}"
ui.action.build: "在 {slot} 建{roomKey}"
ui.action.assign: 按今日派工上工
ui.action.sign: "签发《{titleKey}》"
ui.action.signTarget: "签发《{titleKey}》，对象：{name}"
ui.action.arrivals.accept: 开门收下他们
ui.action.arrivals.refuse: 不开门
ui.action.nightTalk.none: 今晚不找人谈
ui.action.nightTalk: "找 {name} 谈心"
ui.action.lottery.honor: 作数，就按抽签办
ui.action.lottery.redraw: 这回不算，重抽
ui.action.target: "{label}：{name}"
ui.assign.title: "今日派工："
ui.assign.line: "  {n}. {nameKey} → {job}{ot}"
ui.assign.rest: 休息
ui.assign.out: 出井
ui.assign.ot: "（加班）"
ui.assign.study: "学习会：{onKey}"
ui.assign.sortieCount: "抽签出井：{count} 人"
ui.assign.help: "修改：居民编号 洞位（或 rest）；ot 居民编号 切换加班；study 切换学习会；直接回车确认。"
ui.assign.helpSortie: "out 居民编号：派这个人出井，再输一次取消。"
ui.assign.helpLottery: "out 人数：抽签出井的人数，0 取消。"
ui.assign.problem: "这样派不了工：{reason}"
ui.assign.bad: "看不懂这条指令。"
ui.on: 开
ui.off: 不开
ui.prompt.choose: "请输入编号（q 退出）："
ui.prompt.invalid: "请输入 1 到 {max} 之间的编号。"
ui.prompt.assign: "派工指令（回车确认，q 退出）："
ui.quit: "已退出。存档：{path}，用 --load 接着玩。"
ui.saved: "存档：{path}"
ui.load.mismatch: "读不了档：存档用的内容版本是 {saved}，现在的内容版本是 {current}。内容改过以后回放会走出另一条分支。"
ui.log.bad: "！ {text}"
ui.log.good: "＋ {text}"
ui.log.info: "· {text}"
ui.join.comma: "，"
ui.join.semi: "；"
ui.join.names: "、"
ui.option: "  {n}) {label}"
ui.offer.eventTitle: "【{title}】"
ui.offer.councilTitle: "  {titleKey}"
ui.offer.councilBody: "    {bodyKey}"
ui.noActions: "现在没有可做的行动，游戏停在这里。请把存档交给作者排查。"
ui.usage: "用法：npm run play -- --seed <整数> 新开一局；npm run play -- --load saves/<文件>.json 读档接着玩。"
ui.quit.unsaved: "已退出，还没走一步，没有存档。"
ui.load.missing: "读不了档：找不到存档文件 {path}。"
ui.load.badJson: "读不了档：{path} 不是有效的 JSON。"
ui.load.notSave: "读不了档：{path} 不是本游戏的存档。"
ui.load.replayFailed: "读不了档：{path} 里第 {n} 步行动回放不了（{reason}）。存档可能被改动或损坏。"
assign.problem.cannotWork: "{nameKey} 今天不能上工。"
assign.problem.fanUnreachable: "{slot} 的风机房还没有坑道从井口通过去。"
assign.problem.notExposed: "{slot} 还没挖开。"
assign.problem.noWorkstation: "{slot} 没有空的工位了。"
assign.problem.childRoom: "{nameKey} 是孩子，不能去 {slot} 干活。"
assign.problem.overtimeTwice: "{nameKey} 的加班重复了。"
assign.problem.overtimeNoJob: "{nameKey} 没有派活，不能加班。"
assign.problem.noSortie: "没签《成立突击队》，不能派人出井。"
assign.problem.sortieMax: "一次最多派 {max} 个人出井。"
assign.problem.noLottery: "没签《抽签出井》，不能抽签。"
assign.problem.sortieExclusive: "点名出井和抽签出井只能选一样。"
assign.problem.sortieCount: "抽签出井的人数要在 1 到 {max} 之间。"
assign.problem.sortieTwice: "{nameKey} 出井重复了。"
assign.problem.sortieCannotWork: "{nameKey} 今天不能出井。"
assign.problem.sortieChild: "{nameKey} 是孩子，不能出井。"
assign.problem.sortieHasJob: "{nameKey} 已经派了活，不能同时出井。"
assign.problem.labour: "派了 {need} 个人，今天只有 {have} 个劳力。"
assign.problem.adultLabour: "派了 {need} 个大人，今天只有 {have} 个成年劳力。"
ui.resident.specialties: " 专长：{list}"
ui.resident.traits: " 特质：{list}"
ui.resident.relations: " 关系：{list}"
ui.relation.kin: "亲属 {name}"
ui.relation.mentor: "师徒 {name}"
ui.relation.mutualAid: "互助组 {name}"
ui.relation.feud: "过节 {name}"
ui.specialty.planting: 种植
ui.specialty.broadcast: 广播
ui.specialty.clerk: 文书
ui.specialty.medic: 医护
ui.specialty.mechanic: 机修
ui.specialty.labor: 力气活
ui.offer.arrival.sick: " [病号]"
ui.offer.arrival.child: " [孩子]"
ui.map: "图纸："
ui.map.slot: "  {slot} 第 {layer} 层 {sizeKey} {rockKey} {where}{disabled}"
ui.map.empty: 空洞
ui.map.unreached: （还没挖到）
ui.map.tunnels: "可挖的坑道：{list}"
ui.map.tunnelTo: "{tunnel} 通往 {slot}"
ui.map.tunnelLink: "{tunnel}（两头都已挖到，打通成近路）"
ui.map.halfDug: （挖了一半）
ui.map.fan.reachable: "风机房：坑道已通，可以派人检修。"
ui.map.fan.unreachable: "风机房：还没有坑道通到，没法检修。"
ui.map.shelterHint: "旧图纸：第 {layer} 层有一处旧防空洞。"
ui.size.small: 小洞
ui.size.medium: 中洞
ui.size.large: 大洞
ui.rock.loess: 黄土
ui.rock.hard: 硬岩
ui.rock.seep: 渗水层
ui.rock.loose: 松动层
ui.rock.cave: 天然溶洞
ui.rock.oldShelter: 旧防空洞
ui.rock.unknown: 岩层不明
`});function v5(){let e=h5(g5(_5,`../content/`));if(!e.ok)throw Error(`bundled content is invalid:
${e.errors.map(e=>`  - ${e}`).join(`
`)}`);return e.content}var y5={zh:{"web.title":`竖井`,"web.subtitle":`井委会值班簿 · 纸面原型`,"web.newGame":`新开一局`,"web.seed":`种子（留空随机）`,"web.seedBad":`种子要填整数。`,"web.confirmNew":`放弃现在这一局，重新开始？`,"web.menu":`新局`,"web.seedIs":`种子 {seed}`,"web.load.mismatch":`旧存档是用另一版内容玩的，回放会走出另一条分支，没法接着玩。请新开一局。`,"web.load.badSave":`旧存档读不了，请新开一局。`,"web.load.replay":`旧存档回放到第 {n} 步出了错，请新开一局。`,"web.storageOff":`浏览器不让存档（可能是无痕模式），这一局关掉页面就没了。`,"web.stat.food":`粮食`,"web.stat.locked":`封存`,"web.stat.oxygen":`氧气`,"web.stat.fan":`风机`,"web.stat.battery":`蓄电池`,"web.stat.days":`{n} 天`,"web.stat.hope":`希望`,"web.stat.discontent":`不满`,"web.stat.zeal":`觉悟`,"web.stat.people":`人口`,"web.group.skip":`不动工`,"web.group.dig":`挖坑道`,"web.group.reinforce":`加固`,"web.group.build":`建洞室`,"web.section.map":`图纸`,"web.section.residents":`居民`,"web.section.log":`值班记录`,"web.section.signed":`已签决议`,"web.log.empty":`还没有记录。`,"web.log.turn":`第 {day} 天 · {phase}：{label}`,"web.assign.job":`岗位`,"web.assign.ot":`加班`,"web.assign.out":`出井`,"web.assign.study":`开学习会`,"web.assign.lottery":`抽签出井人数`,"web.assign.reset":`恢复默认`,"web.assign.confirm":`确认派工`,"web.assign.cap":`{n} 个工位`,"web.resident.health":`健康`,"web.resident.stress":`压力`,"web.resident.stance":`表态`,"web.end.title":`这一局结束了`,"web.end.again":`再来一局`,"web.end.sameSeed":`同一种子再来`,"web.end.alive":`活着的`,"web.end.dead":`去世`,"web.end.left":`出走`,"web.end.days":`撑过`,"web.error":`出错了：{msg}`},en:{"web.title":`Shaft`,"web.subtitle":`Shaft committee duty log · paper prototype`,"web.newGame":`New game`,"web.seed":`Seed (blank = random)`,"web.seedBad":`The seed must be a whole number.`,"web.confirmNew":`Abandon this game and start again?`,"web.menu":`New`,"web.seedIs":`Seed {seed}`,"web.load.mismatch":`The old save was made with different content and cannot be replayed. Start a new game.`,"web.load.badSave":`The old save cannot be read. Start a new game.`,"web.load.replay":`The old save failed to replay at step {n}. Start a new game.`,"web.storageOff":`This browser will not keep saves (private mode?); this game is lost when the page closes.`,"web.stat.food":`Food`,"web.stat.locked":`locked`,"web.stat.oxygen":`Oxygen`,"web.stat.fan":`Fan`,"web.stat.battery":`Battery`,"web.stat.days":`{n} days`,"web.stat.hope":`Hope`,"web.stat.discontent":`Discontent`,"web.stat.zeal":`Zeal`,"web.stat.people":`People`,"web.group.skip":`No works`,"web.group.dig":`Dig tunnels`,"web.group.reinforce":`Reinforce`,"web.group.build":`Build rooms`,"web.section.map":`Blueprint`,"web.section.residents":`Residents`,"web.section.log":`Duty log`,"web.section.signed":`Signed decisions`,"web.log.empty":`Nothing yet.`,"web.log.turn":`Day {day} · {phase}: {label}`,"web.assign.job":`Post`,"web.assign.ot":`Overtime`,"web.assign.out":`Go out`,"web.assign.study":`Study session`,"web.assign.lottery":`Lottery: people out`,"web.assign.reset":`Reset`,"web.assign.confirm":`Confirm`,"web.assign.cap":`{n} posts`,"web.resident.health":`Health`,"web.resident.stress":`Stress`,"web.resident.stance":`Stance`,"web.end.title":`The game is over`,"web.end.again":`Play again`,"web.end.sameSeed":`Same seed again`,"web.end.alive":`Alive`,"web.end.dead":`Died`,"web.end.left":`Left`,"web.end.days":`Lasted`,"web.error":`Error: {msg}`}};function Y(e,t={}){return y5.zh[e].replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:String(t[n]))}var b5=`shaft.save.v1`,x5=document.getElementById(`app`);function X(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function S5(){try{let e=`shaft.probe`;return localStorage.setItem(e,`1`),localStorage.removeItem(e),{persistent:!0,store:{load:()=>localStorage.getItem(b5),save:e=>{try{localStorage.setItem(b5,e)}catch{}},clear:()=>localStorage.removeItem(b5)}}}catch{return{store:Ea(),persistent:!1}}}var Z,Q,C5=!0,w5=null,$=null,T5=[];function E5(e){return e.reason===`none`?null:e.reason===`mismatch`?Y(`web.load.mismatch`):e.reason===`replay`?Y(`web.load.replay`,{n:(e.detail??`?`).split(`:`)[0]}):Y(`web.load.badSave`)}function e7(){if(T5=[],!Q.loaded){x5.innerHTML=t7();return}let e=Q.state;Q.editingAssignment?$??=Q.defaultDraft():$=null,x5.innerHTML=[n7(e),i7(e),`<main class="main">`,e.phase===`ended`?v7(e):l7(e),_7(e),`</main>`].join(``)}function t7(){return`
  <div class="title-screen">
    <div class="card title-card">
      <div class="stamp">${X(E(Z,`map.huangtushan.name`))}</div>
      <h1>${X(Y(`web.title`))}</h1>
      <p class="subtitle">${X(Y(`web.subtitle`))}</p>
      ${w5?`<p class="notice">${X(w5)}</p>`:``}
      ${C5?``:`<p class="notice">${X(Y(`web.storageOff`))}</p>`}
      <label class="field"><span>${X(Y(`web.seed`))}</span>
        <input id="seed" type="text" inputmode="numeric" autocomplete="off" pattern="-?[0-9]*" /></label>
      <button class="btn primary" data-cmd="new">${X(Y(`web.newGame`))}</button>
    </div>
  </div>`}function n7(e){return`
  <header class="topbar">
    <div class="topbar-title"><b>${X(Y(`web.title`))}</b>
      <span>${X(E(Z,`ui.header`,{day:e.phase===`ended`?e.endedDay??e.day:e.day,phaseKey:`ui.phase.${e.phase}`}).replace(/=+/g,``).trim())}</span></div>
    <div class="topbar-right"><span class="seed">${X(Y(`web.seedIs`,{seed:e.seed}))}</span>
      <button class="btn small" data-cmd="menu">${X(Y(`web.menu`))}</button></div>
  </header>`}function r7(e,t,n=!1){return`<div class="stat${n?` warn`:``}"><span class="stat-label">${X(e)}</span><span class="stat-value">${X(t)}</span></div>`}function i7(e){let t=e.resources,n=Math.round,r=Math.floor(t.battery/Z.balance.oxygen.fanPower),i=mn(e).length;return`<section class="status">
    ${r7(Y(`web.stat.food`),`${n(t.food)}${t.foodLocked>0?`（${Y(`web.stat.locked`)} ${n(t.foodLocked)}）`:``}`,t.food-t.foodLocked<i*2)}
    ${r7(Y(`web.stat.oxygen`),`${n(t.oxygen)}/${n(t.oxygenCap)}`,t.oxygen<t.oxygenCap*.3)}
    ${r7(Y(`web.stat.fan`),`${n(t.fanEfficiency)}%`,t.fanEfficiency<50)}
    ${r7(Y(`web.stat.battery`),Y(`web.stat.days`,{n:r}),r<=2)}
    ${r7(Y(`web.stat.hope`),String(n(e.bars.hope)),e.bars.hope<25)}
    ${r7(Y(`web.stat.discontent`),String(n(e.bars.discontent)),e.bars.discontent>70)}
    ${r7(Y(`web.stat.zeal`),String(n(e.bars.zeal)))}
    ${r7(Y(`web.stat.people`),String(i))}
  </section>`}function a7(e){return e.split(`
`).map(e=>e.trim()).filter(e=>e!==``).map(e=>`<p>${X(e)}</p>`).join(``)}function o7(e,t){let n=e.residents.find(e=>e.id===t);return n?E(Z,n.nameKey):``}function s7(e){let t=e.offer;if(t?.kind===`event`){let n=Z.events.find(e=>e.id===t.event);if(n){let r={resident:o7(e,t.resident)};return`<article class="card offer event"><h2>${X(E(Z,n.titleKey,r))}</h2>${a7(E(Z,n.textKey,r))}</article>`}}if(t?.kind===`council`){let e=t.decisions.map(e=>{let t=Z.decisions.find(t=>t.id===e);return t?`<div class="decision"><h3>《${X(E(Z,t.titleKey))}》</h3>${a7(E(Z,t.bodyKey))}</div>`:``}).join(``);return`<article class="card offer council"><h2>${X(E(Z,`ui.offer.council`))}</h2>${e}</article>`}let n=vn(e,Z);return n===``?``:`<article class="card offer ${t?.kind??e.phase}">${a7(n)}</article>`}function c7(e,t,n=``){return`<button class="btn choice ${n}" data-act="${T5.push(e)-1}">${X(yn(e,t,Z))}</button>`}function l7(e){let t=[s7(e)];if($!==null)return t.push(u7(e,$)),t.join(``);let n=Q.actions();if(n.length===0)t.push(`<div class="card notice">${X(E(Z,`ui.noActions`))}</div>`);else if(e.phase===`engineering`){let r=[[Y(`web.group.skip`),n.filter(e=>e.type===`skipEngineering`)],[Y(`web.group.dig`),n.filter(e=>e.type===`dig`)],[Y(`web.group.reinforce`),n.filter(e=>e.type===`reinforce`)],[Y(`web.group.build`),n.filter(e=>e.type===`build`)]];t.push(`<section class="card actions"><h2>${X(E(Z,`ui.phase.engineering`))}</h2>`);for(let[n,i]of r)i.length!==0&&t.push(`<h3>${X(n)}</h3><div class="choices">${i.map(t=>c7(t,e)).join(``)}</div>`);t.push(`</section>`)}else t.push(`<section class="card actions"><div class="choices">${n.map(t=>c7(t,e)).join(``)}</div></section>`);return t.join(``)}function u7(e,t){let n=function(e){return Z.map.slots.map(t=>({m:t,n:Tt(e,Z,t.id)})).filter(e=>e.n>0).map(({m:t,n})=>{let r=Z.rooms.find(n=>n.id===e.slots[t.id].room),i=`${E(Z,`ui.slot.room`,{slot:t.id,roomKey:r?.nameKey??``})}（${Y(`web.assign.cap`,{n})}）`;return{slot:t.id,label:i}})}(e),r=_(e,`lottery`),i=!r&&_(e,`sortie`),a=t.sortie??[],o=mn(e).filter(e=>t.jobs[e.id]!==void 0||a.includes(e.id)).map(e=>{let r=t.jobs[e.id],o=a.includes(e.id),s=new Set(n.map(e=>e.slot)),c=[`<option value="rest"${r===`rest`?` selected`:``}>${X(E(Z,`ui.assign.rest`))}</option>`].concat(n.map(e=>`<option value="${X(e.slot)}"${r===e.slot?` selected`:``}>${X(e.label)}</option>`)).concat(r!==void 0&&r!==`rest`&&!s.has(r)?[`<option value="${X(r)}" selected>${X(r)}</option>`]:[]),l=t.overtime.includes(e.id);return`<div class="assign-row${o?` is-out`:``}">
        <div class="assign-name">${X(E(Z,e.nameKey))}${e.age===`child`?` <small>${X(E(Z,`ui.offer.arrival.child`).trim())}</small>`:``}</div>
        <div class="assign-controls">
          ${o?`<span class="tag">${X(E(Z,`ui.assign.out`))}</span>`:`<select data-job="${X(e.id)}" aria-label="${X(Y(`web.assign.job`))}">${c.join(``)}</select>`}
          ${o?``:`<button class="btn toggle${l?` on`:``}" data-ot="${X(e.id)}" ${r===void 0||r===`rest`?`disabled`:``}>${X(Y(`web.assign.ot`))}</button>`}
          ${i?`<button class="btn toggle${o?` on`:``}" data-out="${X(e.id)}">${X(Y(`web.assign.out`))}</button>`:``}
        </div>
      </div>`}).join(``),s=Q.problem(t),c=r?`<div class="assign-row"><div class="assign-name">${X(Y(`web.assign.lottery`))}</div><div class="assign-controls stepper">
        <button class="btn small" data-lot="-1">−</button><span class="count">${t.sortieCount??0}</span><button class="btn small" data-lot="1">＋</button></div></div>`:``;return`<section class="card assign">
    <h2>${X(E(Z,`ui.assign.title`))}</h2>
    ${o}
    ${c}
    <div class="assign-row"><div class="assign-name">${X(Y(`web.assign.study`))}</div><div class="assign-controls">
      <button class="btn toggle${t.study?` on`:``}" data-cmd="study">${X(E(Z,t.study?`ui.on`:`ui.off`))}</button></div></div>
    ${s?`<p class="problem">${X(s)}</p>`:``}
    <div class="choices row">
      <button class="btn" data-cmd="resetAssign">${X(Y(`web.assign.reset`))}</button>
      <button class="btn primary" data-cmd="confirmAssign" ${s?`disabled`:``}>${X(Y(`web.assign.confirm`))}</button>
    </div>
  </section>`}function d7(e){let t=[...new Set(Z.map.slots.map(e=>e.layer))].sort((e,t)=>e-t),n=[...new Set(Z.map.slots.map(e=>e.id.replace(/\d+$/,``)))].sort(),r=[];for(let i of t){r.push(`<div class="layer-label">${i}</div>`);for(let t of n){let n=Z.map.slots.find(e=>e.layer===i&&e.id.replace(/\d+$/,``)===t);if(!n){r.push(`<div class="cell rock-solid"></div>`);continue}let a=e.slots[n.id],o=Z.rooms.find(e=>e.id===a.room),s=a.exposed||a.rockKnown,c=[`cell`,a.exposed?`exposed`:`hidden`,`size-${n.size}`,a.disabledDays>0?`disabled`:``,o?`has-room`:``].join(` `);r.push(`<div class="${c}">
        <div class="cell-id">${X(n.id)} <small>${X(E(Z,`ui.size.${n.size}`))}</small></div>
        <div class="cell-room">${X(o?E(Z,o.nameKey):a.exposed?E(Z,`ui.map.empty`):`？`)}</div>
        <div class="cell-rock">${X(s&&a.rockKnown?E(Z,`ui.rock.${a.rock}`):E(Z,`ui.rock.unknown`))}</div>
        ${a.disabledDays>0?`<div class="cell-off">${X(E(Z,`ui.slot.disabled`,{days:a.disabledDays}))}</div>`:``}
      </div>`)}}let i=_n(e,Z).split(`
`).slice(1).filter(e=>!e.startsWith(`  `));return`<div class="map" style="grid-template-columns: 1.4em repeat(${n.length}, minmax(0, 1fr))">${r.join(``)}</div>${a7(i.join(`
`))}`}var f7=e=>`ui.mind.${e<0?`n${-e}`:e>0?`p${e}`:`0`}`;function p7(e,t,n){let r=Math.max(0,Math.min(100,Math.round(t)));return`<div class="bar${n?` bad`:``}"><span>${X(e)} ${Math.round(t)}</span><i style="width:${r}%"></i></div>`}function m7(e,t){let n=Z.archetypes.find(e=>e.id===t.archetype),r=[];t.status!==`ok`&&r.push(E(Z,`ui.status.${t.status}`));for(let e of t.marks)r.push(E(Z,`ui.mark.${e}`));let i=[];if(t.innerKnown&&i.push(E(Z,`ui.resident.inner`,{innerKey:f7(t.inner)}).trim()),t.specialties.length>0&&i.push(E(Z,`ui.resident.specialties`,{list:t.specialties.map(e=>E(Z,`ui.specialty.${e}`)).join(E(Z,`ui.join.names`))}).trim()),t.traits.length>0){let e=t.traits.map(e=>E(Z,Z.traits.find(t=>t.id===e)?.nameKey??e));i.push(E(Z,`ui.resident.traits`,{list:e.join(E(Z,`ui.join.names`))}).trim())}if(t.relations.length>0){let n=t.relations.map(t=>E(Z,`ui.relation.${t.kind}`,{name:o7(e,t.other)}));i.push(E(Z,`ui.resident.relations`,{list:n.join(E(Z,`ui.join.comma`))}).trim())}return`<div class="resident">
    <div class="resident-head"><b>${X(E(Z,t.nameKey))}</b> <span class="muted">${X(E(Z,n?.nameKey??t.archetype))}</span>
      ${r.map(e=>`<span class="tag">${X(e)}</span>`).join(``)}</div>
    <div class="bars">${p7(Y(`web.resident.health`),t.health,t.health<40)}${p7(Y(`web.resident.stress`),t.stress,t.stress>60)}</div>
    <div class="resident-line">${X(Y(`web.resident.stance`))}：${X(E(Z,f7(t.stance)))}</div>
    ${i.map(e=>`<div class="resident-line muted">${X(e)}</div>`).join(``)}
  </div>`}function h7(e){let t=mn(e).map(t=>m7(e,t));for(let n of[`dead`,`left`]){let r=e.residents.filter(e=>e.status===n).map(e=>E(Z,e.nameKey));r.length>0&&t.push(`<p class="muted">${X(E(Z,`ui.gone.${n}`,{list:r.join(E(Z,`ui.join.names`))}))}</p>`)}return t.join(``)}function g7(){return Q.turns.length===0?`<p class="muted">${X(Y(`web.log.empty`))}</p>`:Q.turns.slice(-80).reverse().map(e=>`<div class="turn"><div class="turn-head">${X(Y(`web.log.turn`,{day:e.day,phase:E(Z,`ui.phase.${e.phase}`),label:e.label}))}</div>
        ${e.lines.map(e=>`<div class="log ${e.tone}">${X(E(Z,`ui.log.${e.tone}`,{text:e.text}))}</div>`).join(``)}</div>`).join(``)}function _7(e){let t=e.signed.map(e=>`《${E(Z,Z.decisions.find(t=>t.id===e)?.titleKey??e)}》`);return`
  <details class="card section" open><summary>${X(Y(`web.section.log`))}</summary><div class="log-list">${g7()}</div></details>
  <details class="card section"><summary>${X(Y(`web.section.map`))}</summary>${d7(e)}</details>
  <details class="card section"><summary>${X(Y(`web.section.residents`))}（${mn(e).length}）</summary>${h7(e)}</details>
  ${t.length>0?`<details class="card section"><summary>${X(Y(`web.section.signed`))}（${t.length}）</summary><p>${X(t.join(E(Z,`ui.join.names`)))}</p></details>`:``}`}function v7(e){let t=t=>e.residents.filter(e=>e.status===t).length;return`
  <article class="card offer ending">
    <div class="stamp">${X(Y(`web.end.title`))}</div>
    ${a7(vn(e,Z))}
    <div class="status end-stats">
      ${r7(Y(`web.end.days`),Y(`web.stat.days`,{n:e.endedDay??e.day}))}
      ${r7(Y(`web.end.alive`),String(mn(e).length))}
      ${r7(Y(`web.end.dead`),String(t(`dead`)))}
      ${r7(Y(`web.end.left`),String(t(`left`)))}
    </div>
    <div class="choices">
      <button class="btn primary" data-cmd="again">${X(Y(`web.end.again`))}</button>
      <button class="btn" data-cmd="sameSeed">${X(Y(`web.end.sameSeed`))}</button>
    </div>
  </article>`}function y7(){return Math.floor(Math.random()*1e6)}function b7(e){$=w5=null,Q.start(e),e7(),window.scrollTo(0,0)}function x7(e){try{e()}catch(e){alert(Y(`web.error`,{msg:e instanceof Error?e.message:String(e)})),e7()}}function S7(e){let t=e.target.closest(`button`);t&&!t.disabled&&x7(()=>{let e=t.dataset.act;if(e!==void 0){let t=T5[Number(e)];if(t===void 0)return;let n=Q.state.day;Q.act(t),e7(),(Q.state.day!==n||Q.state.phase===`ended`)&&window.scrollTo(0,0)}else{if($!==null){let e=t.dataset.ot;if(e!==void 0)return $.overtime=$.overtime.includes(e)?$.overtime.filter(t=>t!==e):[...$.overtime,e],e7();let n=t.dataset.out;if(n!==void 0){let e=$.sortie??[];return e.includes(n)?($.sortie=e.filter(e=>e!==n),$.jobs[n]=`rest`):($.sortie=[...e,n],delete $.jobs[n],$.overtime=$.overtime.filter(e=>e!==n)),$.sortie.length===0&&delete $.sortie,e7()}let r=t.dataset.lot;if(r!==void 0){let e=($.sortieCount??0)+Number(r);return e>0?$.sortieCount=e:delete $.sortieCount,e7()}}switch(t.dataset.cmd){case`new`:{let e=document.getElementById(`seed`)?.value.trim()??``,t=e===``?y7():Number(e);return Number.isInteger(t)?b7(t):(w5=Y(`web.seedBad`),e7())}case`menu`:(Q.state.phase===`ended`||confirm(Y(`web.confirmNew`)))&&(Q.clear(),w5=null,e7());return;case`again`:return b7(y7());case`sameSeed`:return b7(Q.state.seed);case`study`:return $&&($.study=!$.study),e7();case`resetAssign`:return $=Q.defaultDraft(),e7();case`confirmAssign`:if($&&Q.problem($)===null){let e=$;$=null,Q.act(e),e7(),window.scrollTo(0,0)}}}})}function C7(e){let t=e.target;if(!(t instanceof HTMLSelectElement)||$===null)return;let n=t.dataset.job;n!==void 0&&x7(()=>{$.jobs[n]=t.value,t.value===`rest`&&($.overtime=$.overtime.filter(e=>e!==n)),$.sortie!==void 0&&($.sortie=$.sortie.filter(e=>e!==n),$.sortie.length===0&&delete $.sortie),e7()})}(function(){try{Z=v5()}catch(e){x5.innerHTML=`<div class="card error">${X(Y(`web.error`,{msg:e instanceof Error?e.message:String(e)}))}</div>`;return}let e=S5();C5=e.persistent,Q=new eo(Z,e.store);let t=Q.resume();t.ok||(w5=E5(t)),x5.addEventListener(`click`,S7),x5.addEventListener(`change`,C7),e7()})();