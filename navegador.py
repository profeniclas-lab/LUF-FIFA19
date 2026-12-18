from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 p=b.new_page();p.set_default_timeout(6000);errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('dialog',lambda d:d.accept())
 p.route('https://fifastatic.fifaindex.com/**',lambda route:route.abort())
 p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
 p.locator('.star').first.click()
 p.locator('.edit').first.click()
 p.fill('#n0','4');p.fill('#n1','0');p.click('#form .go')
 p.click('header button');p.click('header .go')
 p.reload()
 assert p.evaluate('state.days[0][0].join()')=='4,0,1,'
 p.evaluate('go(2)');p.fill('#find','Barcelona');assert p.locator('td.left').count()>=1
 p.locator('td.left .club').first.click()
 assert p.locator('.duo svg').count()==2
 p.locator('.hero button').last.click()
 p.evaluate("go(9)")
 assert p.locator('.hero').count()==5
 p.set_viewport_size({'width':390,'height':844})
 assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
 p.locator('.hero .go').first.click()
 p.select_option('#side',index=1)
 p.fill('#n0','3');p.fill('#n1','1');p.click('#form .go')
 p.reload()
 p.click('header .go')
 p.evaluate('go(10)')
 assert '1 con equipo elegido' in p.locator('main').inner_text()
 assert p.evaluate("personal().length===2&&personal()[0][0]===-1&&personal()[1][0]>=0&&personal()[1][1]===3&&personal()[1][2]===1")
 p.evaluate("state.days.pop();state.scores={};restore(state);go(0)")
 print(p.evaluate(''' ()=>{
 function ok(c){if(!c)throw Error("Fallo")}
 let [x,y]=league(1)[0];ok(stats[x].p===5&&stats[y].p===0)
 let legs=new Set(),counts=ids.map(()=>0),cup=0,total=0
 for(let t=0;t<112;t++){
 let ps=pairs(t),c=dates[t].c
 ok(new Set(ps.flat()).size===2*ps.length)
 if(c<0)for(let [a,b] of ps){ok(div(a)===div(b));legs.add(a+'-'+b);counts[a]++;counts[b]++}
 else {cup+=ps.length;if(!c)ok(ps.flat().every(i=>i>=373))}
 total+=ps.length
 if(!t)continue
 let day=ps.map(([a,b])=>sim(a,b,c))
 if(c===0)day[0]=[1,1,1,ps[0][1]]
 apply(t,day);state.days.push(day)
 if(c===0)ok(winners[0]===ps[0][1])
 }
 ok(total===32600&&cup===650&&legs.size===31950&&champ!==null)
 ok(counts.every((n,i)=>n===stats[i].g&&n===(div(i)===1?100:98)))
 ok(stats.every(s=>s.p===5*s.b+4*s.w+2*s.e+s.l&&s.o>=40&&s.o<=99&&s.m>=0&&s.m<=100))
 let before=JSON.stringify([champ,stats]),json=JSON.stringify(state)
 restore(JSON.parse(json));ok(before===JSON.stringify([champ,stats]))
 for(let i=0;i<7;i++)go(i)
 for(let d=1;d<=13;d++)ok(rank(d).length===group(d).length)
 return [legs.size,cup,total,json.length]
 }'''))
 assert not errors,errors
 print('OK')
 b.close()
