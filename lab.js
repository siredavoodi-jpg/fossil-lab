const $=s=>document.querySelector(s);
function say(who,t){const k=who==='kid';$('#sayImg').src=k?AV.kid:AV.doc;$('#sayWho').textContent=k?'علیرضا':'خانم طاهری';$('#sayText').textContent=t}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
