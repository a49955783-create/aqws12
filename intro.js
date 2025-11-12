document.addEventListener('DOMContentLoaded', function(){
  const intro = document.getElementById('intro');
  const main = document.getElementById('main');
  setTimeout(() => {
    if(intro && main){
      intro.style.transition = 'opacity 0.35s ease';
      intro.style.opacity = '0';
      setTimeout(()=>{ intro.style.display = 'none'; main.style.display = 'block'; setTimeout(()=> main.style.opacity = '1', 20); }, 400);
    }
  }, 900);
});