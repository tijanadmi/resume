const jobs=[
['2022','Freelance','Go Developer|Go programer','I build Go applications on AWS, develop REST APIs and connect services using WebSockets and gRPC. I work with Oracle, PostgreSQL, MariaDB and MongoDB.|Razvijam Go aplikacije na AWS-u, pravim REST API-je i povezujem servise preko WebSocket-a i gRPC-a. Radim sa bazama Oracle, PostgreSQL, MariaDB i MongoDB.'],
['2022','EMS','Software Developer|Softverski inženjer','I develop and test Java EE modules with Oracle ADF, integrate external systems and help move services to Go.|Razvijam i testiram Java EE module u Oracle ADF-u, povezujem spoljne sisteme i radim na prelasku servisa na Go.'],
['2006 – 2022','EMS','Oracle Developer|Oracle programer','I mapped business processes and built applications and reports using Java EE, ADF, EJB, JPA, Oracle Forms and Reports.|Analizirala sam poslovne procese i razvijala aplikacije i izveštaje koristeći Java EE, ADF, EJB, JPA, Oracle Forms i Reports.'],
['1998 – 2006','MUP RS','Systems Analyst & Developer|Sistem analitičar i programer','I developed Oracle Forms modules and reports, maintained PL/SQL procedures and tested system integrations.|Razvijala sam Oracle Forms module i izveštaje, održavala PL/SQL procedure i testirala integracije sistema.']]
const steps=[
['Discovery|Upoznavanje','We start with who will use the site or application and what they need to accomplish.|Prvo razgovaramo o tome ko će koristiti sajt ili aplikaciju i šta želi da postigne.'],
['Analysis|Analiza','I map the current workflow, identify exceptions and agree with you on what the first version should cover.|Pratim tok rada, izdvajam izuzetke i sa vama dogovaram šta treba da obuhvati prva verzija.'],
['Architecture|Arhitektura','I plan how screens, services and data fit together and where we need to connect existing systems.|Planiram kako će ekrani, servisi i podaci biti povezani i gde treba uključiti postojeće sisteme.'],
['Development|Razvoj','I build one working feature at a time so you can try it and give feedback early.|Razvijam funkcionalnosti jednu po jednu kako biste ih isprobali i na vreme dali sugestije.'],
['Testing|Testiranje','I check everyday tasks, invalid inputs and what happens when a connected service is unavailable.|Proveravam svakodnevne zadatke, pogrešne unose i ponašanje aplikacije kada neki od servisa nije dostupan.'],
['Deployment|Puštanje u rad','I set up the production environment, deploy the application and check the main workflows after launch.|Pripremam produkciono okruženje, postavljam aplikaciju i nakon pokretanja proveravam ključne funkcionalnosti.']]
const services=[
['Websites|Izrada sajtova','Responsive websites that present your business and make it easy for visitors to get in touch.|Sajtovi prilagođeni telefonu i računaru koji predstavljaju vaš posao i olakšavaju kontakt.'],
['Business software|Poslovni softver','Web applications tailored to how your team enters, reviews and shares information.|Veb aplikacije prilagođene načinu na koji vaš tim unosi, proverava i deli podatke.'],
['APIs & databases|API-ji i baze podataka','Database design, integration with existing systems and automated data exchange.|Projektovanje baza, povezivanje postojećih sistema i automatizacija razmene podataka.']]
const fs = require('node:fs')
const base='https://resume.tdispaces.com/'
const social='<a href="https://www.linkedin.com/in/tijana-dmitrovic-ilijev-2904223b/">LinkedIn ↗</a> <a href="https://github.com/tijanadmi">GitHub ↗</a>'
const email='<a href="mailto:tijanadmi@yahoo.com">tijanadmi@yahoo.com</a>'
const tech=['Next.js','React','Go','Docker','PostgreSQL']
for(const sr of [false,true]){
 const t=s=>s.split('|')[+sr]??s
 const lang=t('en|sr-Latn')
 const file=t('index.html|sr.html')
 const pdf='Tijana-Dmitrovic-Ilijev-'+t('EN|SR')+'.pdf'
 const role=t('Full-Stack Developer based in Belgrade|Full-stack programer iz Beograda')
 const bio=t('I build modern websites, business applications and backend systems. I’ve been developing software since 1998, from Oracle databases to web interfaces built with React and Next.js.|Pravim moderne sajtove, poslovne aplikacije i serverske sisteme. Softver razvijam od 1998. godine, od Oracle baza podataka do korisničkih interfejsa u React-u i Next.js-u.')
 const nav={'about':'About|O meni',services:'Services|Usluge',process:'How I work|Kako radim',skills:'Skills|Veštine',resume:'Experience|Iskustvo',contact:'Contact|Kontakt'}
 const skills=[['Frontend','Next.js, React, TanStack Query (React Query)'],['Backend','Go (Golang), Java EE, Oracle ADF'],['APIs|Integracije','REST, gRPC, WebSockets, SFTP'],['Databases|Baze podataka','Oracle, PostgreSQL, MariaDB, MongoDB, SQL, PL/SQL'],['Infrastructure|Infrastruktura','AWS, Docker, Linux']]
 const outcomes=[
 'A clear goal and a list of users.|Jasan cilj i pregled korisnika.',
 'A prioritized list of features for the first release.|Lista funkcionalnosti za prvu verziju, po prioritetu.',
 'A diagram of the main components and data flows.|Šema glavnih komponenti i tokova podataka.',
 'A working version you can try.|Radna verzija koju možete da isprobate.',
 'A record of the checks, fixes and remaining issues.|Pregled provera, ispravki i preostalih problema.',
 'A live application with its key workflows verified.|Aplikacija u produkciji sa proverenim ključnim funkcionalnostima.']
 const examples=[
 'I build responsive pages and forms that keep data up to date as you work.|Pravim stranice i forme prilagođene različitim ekranima i osvežavam podatke tokom rada.',
 'I implement business rules and build services that process requests.|Poslovna pravila ugrađujem u servise koji obrađuju zahteve.',
 'I connect systems through APIs, real-time updates and file transfers.|Povezujem sisteme putem API-ja, razmene podataka u realnom vremenu i prenosa datoteka.',
 'I design data models, write queries and maintain stored procedures.|Projektujem modele podataka, pišem upite i održavam procedure u bazi.',
 'I package applications in containers and deploy them on AWS.|Pakujem aplikacije u kontejnere i postavljam ih na AWS.']
 const icons=['M3 4h18v16H3z M3 9h18 M7 6.5h1','M3 4h18v6H3z M3 14h18v6H3z M7 7h1 M7 17h1','M3 7h17l-4-4 M21 17H4l4 4','M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0','M6 18a5 5 0 0 1-1-10a7 7 0 0 1 13 2a4 4 0 0 1 0 8z']
 const history=jobs.map(([date,org,title,desc])=>`<article><b>${date.length===4?date+t(' – present| – danas'):date} · ${org}</b><div><h3>${t(title)}</h3><p>${t(desc)}</p></div></article>`).join('\n')
 const cv=`<a href="${pdf}" download>${t('Download CV|Preuzmi CV')} ↓</a>`
 const links=Object.entries(nav).map(([id,label])=>`<a href="#${id}-section">${t(label)}</a>`).join('\n')
 const serviceIcons=[icons[0], 'M3 4h7v7H3z M14 4h7v4h-7z M3 15h7v5H3z M14 12h7v8h-7z', icons[3]]
 const cards=items=>items.map(([title,desc],i)=>`<article><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="${serviceIcons[i]}"/></svg><h3>${t(title)}</h3><p>${t(desc)}</p></article>`).join('\n')
 const heading=id=>`<h2>${t(nav[id])}</h2>`
 fs.writeFileSync(file,`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tijana Dmitrovic-Ilijev | ${role}</title>
<meta name="description" content="${bio}">
<meta name="google-site-verification" content="0zJzvzRHEoRftwfWaossiLHJPIIEdTbOIgIMcXLB9LE">
<link rel="canonical" href="${base}${sr?'sr.html':''}">
<link rel="alternate" hreflang="en" href="${base}">
<link rel="alternate" hreflang="sr-Latn" href="${base}sr.html">
<link rel="icon" href="images/favicon.ico">
<link rel="stylesheet" href="css/portfolio.css">
</head>
<body id="home-section">
<header><div class="wrap bar">
<a class="brand" href="#home-section">TDI<span>.</span> SPACES</a>
<nav>${links}</nav>
<a class="lang" href="${sr?'index.html':'sr.html'}" hreflang="${sr?'en':'sr-Latn'}">${t('SR|EN')}</a>
<details><summary>${t('Menu|Meni')}</summary><div>${links}</div></details>
</div></header>
<main class="wrap">
<section class="hero" id="about-section">
<div><b>Tijana Dmitrovic-Ilijev</b>
<h1>${t("Hi, I'm|Zdravo, ja sam")} <span>Tijana.</span></h1>
<h2>${role}</h2>
<p>${bio}</p>
<div class="actions"><a class="btn" href="#services-section">${t('Explore services|Pogledaj usluge')} ↓</a><a class="btn alt" href="#contact-section">${t("Let's work together|Hajde da sarađujemo")}</a></div>
<div class="actions">${social} ${cv}</div></div>
<img src="images/bg_1.png" alt="" width="1024" height="1024">
</section>
<div class="logos">${tech.map((name,i)=>`<div><img width="34" height="34" alt="" src="images/${name.toLowerCase().replace('.','')}.svg">${name}</div>`).join('')}</div>
<section id="services-section">${heading('services')}<div class="grid">${cards(services)}</div></section>
<section id="process-section">${heading('process')}
<div class="grid process">${steps.map(([title,desc],i)=>`<details class="step">
<summary><b>0${i+1}</b><strong>${t(title)}</strong><span>${t(desc)}</span></summary>
<p><em>${t('Outcome|Rezultat')}</em> ${t(outcomes[i])}</p></details>`).join('\n')}</div></section>
<section id="skills-section">${heading('skills')}
<div class="filters" role="group" aria-label="${t('Filter skills|Filtriraj veštine')}">${['All|Sve',...skills.map(item=>item[0])].map((label,i)=>`<button type="button" aria-pressed="${i===0}">${t(label)}</button>`).join('')}</div>
<div class="skill-grid" aria-live="polite">${skills.map(([title,list],i)=>`<article>
<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="${icons[i]}"/></svg>
<h3>${t(title)}</h3><p>${t(examples[i])}</p>
<div class="tags">${list.split(', ').map(name=>`<span>${name}</span>`).join('')}</div></article>`).join('\n')}</div></section>
<section id="resume-section">${heading('resume')}<div class="history">${history}</div>${cv}</section>
<section id="contact-section"><b>${t(nav.contact)}</b><h2>${t("Let's work together|Hajde da sarađujemo")}</h2>
<div class="actions">${email} ${social} <a href="https://www.tdispaces.com">tdispaces.com ↗</a></div></section>
</main>
<footer class="wrap">© Tijana Dmitrovic-Ilijev · ${t('Belgrade, Serbia|Beograd, Srbija')}
<div class="actions"><a href="https://x.com/IlijevTijana">X</a><a href="https://facebook.com/tijana.dmitrovicilijev">Facebook</a><a href="https://instagram.com/tijana.dmitrovic.ilijev">Instagram</a></div></footer>
<script>
const filters=document.querySelectorAll('.filters button')
const panels=document.querySelectorAll('.skill-grid article')
filters.forEach((button,index)=>button.addEventListener('click',()=>{
  filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)))
  panels.forEach((panel,i)=>panel.hidden=index!==0 && i!==index-1)
}))
const menu=document.querySelector('header details')
document.addEventListener('click',e=>{if(!e.target.closest('summary')) menu.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape') menu.open=false})
document.querySelector('.lang').href+=location.hash
window.onhashchange=()=>document.querySelector('.lang').hash=location.hash

</script>
</body></html>
`)
 fs.writeFileSync(require('node:path').join(require('node:os').tmpdir(),pdf+'.html'),`<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>Tijana Dmitrovic-Ilijev | CV</title>
<style>@page{size:A4;margin:17mm}body{font:10.5pt/1.45 Arial;color:#232831}h1{font-size:26pt;margin:0;border-top:5px solid #edb631;padding-top:12px}h2{font-size:15pt;border-bottom:1px solid #aaa;padding-bottom:4px}h3,p{margin:3px 0}article{margin:15px 0}article b{float:right;font-size:9pt;color:#465265}a{color:#234963;margin-right:12px}</style>
<h1>Tijana Dmitrovic-Ilijev</h1><h3>${role}</h3><p>${email} ${social} <a href="${base}">Portfolio</a></p><br>${bio}
${heading('resume')}${history}${heading('skills')}${skills.map(([title,list])=>`<p><strong>${t(title)}</strong> · ${list}</p>`).join('')}</html>`)
}
