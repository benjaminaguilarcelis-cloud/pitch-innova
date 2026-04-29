gsap.registerPlugin(ScrollTrigger);
LVCore.setupProgress();
LVCore.animateCounters();
LVCore.reveal();
LVCore.pinSections();

gsap.from('.hero .eyebrow,.hero .h1,.hero .lead,.hero .laptop', { y: 42, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out' });

gsap.utils.toArray('.mini-card,.compare .card,.timeline__item').forEach((card, i) => {
  gsap.from(card, { opacity: 0, y: 30, duration: .65, delay: i * .035, scrollTrigger: { trigger: card, start: 'top 88%' }});
});

let chartMade = false;
function makeChart(){
  if(chartMade) return; chartMade = true;
  const ctx = document.getElementById('costChart');
  if(!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Laboratorio físico', 'Kit anual', 'Lab Virtual'],
      datasets: [{ label: 'Costo estimado CLP', data: [8500000,2500000,700000], borderWidth: 1 }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ display:false }, tooltip:{ callbacks:{ label:(c)=>'$'+c.raw.toLocaleString('es-CL')+' CLP' }}},
      scales:{ y:{ ticks:{ callback:(v)=>'$'+Number(v).toLocaleString('es-CL'), color:'#9fb2cb' }, grid:{ color:'rgba(255,255,255,.08)' }}, x:{ ticks:{ color:'#d8e8f8' }, grid:{ display:false }} }
    }
  });
}
ScrollTrigger.create({ trigger:'#chartSection', start:'top 65%', once:true, onEnter:makeChart });

// Secuencia simple para la sección de usuario/cliente
const path = gsap.timeline({ scrollTrigger: { trigger: '#flow', start:'top center', end:'bottom center', scrub:1 }});
path.to('#flow .step', { opacity: 1, y: 0, stagger: .2, duration: .8 });
