(function(){'use strict';
document.querySelectorAll('.msd-estimate-form').forEach(function(form){
 var es=form.dataset.language==='es',msg=form.querySelector('.msd-status'),btn=form.querySelector('button[type=submit]'),label=btn.textContent;
 function show(state,words){msg.dataset.state=state;msg.textContent=words;}
 form.addEventListener('submit',async function(e){e.preventDefault();if(!form.reportValidity())return;
 var name=form.elements.name.value.trim(),phone=form.elements.phone.value.trim();
 if(!name||!phone){show('error',es?'Ingresa tu nombre y número de teléfono.':'Please enter your name and phone number.');return;}
 btn.disabled=true;btn.textContent=es?'Enviando…':'Sending…';
 try{var data=new FormData(form);data.set('access_key',"22216659-a6ab-4c5c-81b8-4da814c97f18");data.set('_subject','New Estimate Request — Michigan Sliding Doors View Experts');data.set('subject','New Estimate Request — Michigan Sliding Doors View Experts');data.set('Source page',location.pathname);data.set('botcheck',form.elements._honey.value||'');
 var res=await fetch('https://api.web3forms.com/submit',{method:'POST',body:data});var result=await res.json();
 if(!res.ok||result.success!==true)throw Error('Submission unsuccessful');
 if(typeof window.msdTrackLead==='function')window.msdTrackLead('form');
 show('success',es?'¡Gracias, '+name+'! Alonso se comunicará contigo al '+phone+'.':'Thank you, '+name+'! Alonso will contact you at '+phone+'.');form.reset();
 }catch(err){show('error',es?'No pudimos enviar la solicitud. Por favor llama o escribe al (734) 333-9985.':'We could not send your request. Please call or text (734) 333-9985.');}
 finally{btn.disabled=false;btn.textContent=label;}
 });
});
})();