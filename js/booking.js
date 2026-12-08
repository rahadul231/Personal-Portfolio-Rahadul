
const form=document.getElementById('request');
const button=form.querySelector('button');
const status=document.getElementById('status');
let busy=false;
function reset(){busy=false;button.disabled=false;}
reset();
window.addEventListener('pageshow',reset);
form.addEventListener('submit',function(event){
 event.preventDefault();
 if(busy)return;
 const name=document.getElementById('name').value.trim();
 const date=document.getElementById('date').value;
 const time=document.getElementById('time').value;
 const topic=document.getElementById('topic').value.trim();
 if(!name||name.length>80||!/[\p{L}]/u.test(name)||topic.length<5||topic.length>500||!/[\p{L}\p{N}]/u.test(topic)){status.textContent='Enter a valid name and a meaningful topic (at least 5 characters).';return;}
 const timestamp=Date.parse(date+'T'+time+':00+06:00');
 if(!Number.isFinite(timestamp)||timestamp<=Date.now()){status.textContent='Choose a valid future date and time in Bangladesh.';return;}
 busy=true;button.disabled=true;
 status.textContent='Opening WhatsApp. Review and send your request there.';
 const message='Hello Rahadul, I would like to request a meeting.\nName: '+name+'\nPreferred date: '+date+'\nPreferred time: '+time+' (Bangladesh, UTC+6)\nTopic: '+topic+'\nPlease let me know if you are available.';
 window.location.href='https://wa.me/8801883370975?text='+encodeURIComponent(message);
 setTimeout(reset,2500);
});
