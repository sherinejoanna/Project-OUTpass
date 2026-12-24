const pass = {
  id:'57198', name:'SHERINE JOANNA', roll:'25110130', cardNumber:'25011102096',
  department:'Department of Computer Science and Engineering',
  course:'B. Tech. Computer Science and Engineering IOT',
  fields:[
    ['Programme Type','Undergraduate'],['Department',null],['Batch Year','2025'],
    ['Reason','outing'],['Start Date','2026-12-30'],['Start Time','15:30:00'],
    ['End Date','2026-12-30'],['End Time','20:30:00']
  ],
  stages:[
    ['Created','Dec 29, 2026 08:54 am'],
    ['Parent Approver','Dec 29, 2026 08:54 am','Approved','Dec 29, 2026 04:15 pm'],
    ['Residential Warden','Dec 29, 2026 04:15 pm','Approved','Dec 30, 2026 02:00 pm'],
    ['Non - Residential<br>Warden','Dec 30, 2026 02:00 pm','Approved (Closed)','Dec 30, 2026 02:00 pm']
  ]
}
const card=location.pathname.endsWith('/qr.html')
const viewer=location.pathname.endsWith('/details.html')
const avatar='<span class="avatar"></span>'
const main=document.querySelector('main')
if(card){
  document.body.className='card'
  main.innerHTML=`${avatar}<h1>${pass.name}</h1>
    <div>${pass.cardNumber}</div><div>${pass.department}</div>
    <div>${pass.course}</div><div>Request ID : ${pass.id}</div>
    <div class="code" role="img" aria-label="Original QR code from supplied pass"></div>`
}else{
  main.innerHTML=`<section>
    <div><label>Request ID</label>${pass.id}</div>
    <div><label>Status</label>Approved</div>
    <div><label>Created By</label>${avatar}${pass.name}</div>
    </section>
    ${viewer?'':`<a class="open" href="qr.html"><label>QR Code</label>
    <svg viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="1.6">
    <path d="M1 7V1H7M35 1H41V7M41 35V41H35M7 41H1V35M21 5V37M5 21H37"/>
    <g id="box"><rect x="6" y="6" width="11" height="11"/><rect x="10" y="10" width="3" height="3"/></g>
    <use href="#box" x="19"/><use href="#box" y="19"/><use href="#box" x="19" y="19"/></svg></a>`}
    <article>${pass.stages.map(([role,start,status,end])=>`<div class="stage">
    <div>${role}<small>${start}</small>${status?'<aside>1 Updates</aside>':''}</div>
    ${status?`<div class="approved">${status}<small>${end}</small></div>`:''}</div>`).join('')}</article>
    <dl>${[['Name',pass.name],['Roll Number',pass.roll],...pass.fields].map(([key,value])=>`<dt>${key}</dt><dd>${value??pass.department}</dd>`).join('')}</dl>`
}
const root=document.documentElement
window.addEventListener('load',()=>{
  if(matchMedia('(pointer:coarse) and (display-mode:browser)').matches &&
     !location.hash && !scrollY && root.scrollHeight>innerHeight &&
     performance.getEntriesByType('navigation')[0]?.type==='navigate') window.scrollTo(0,1)
})
