const form=document.querySelector('form');
form?.addEventListener('submit',event=>{event.preventDefault();alert('Thank you! We have received your message.');form.reset();});