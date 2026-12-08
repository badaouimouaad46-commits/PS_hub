const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',mainNav.classList.contains('open')?'true':'false')});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mainNav.classList.remove('open')));

const searchInput=document.getElementById('searchInput');
const categoryFilter=document.getElementById('categoryFilter');
const cards=[...document.querySelectorAll('.game-card')];
const emptyState=document.getElementById('emptyState');
function filterCards(){
 const q=searchInput.value.trim().toLowerCase();
 const category=categoryFilter.value;
 let visible=0;
 cards.forEach(card=>{
  const title=(card.dataset.title||'').toLowerCase();
  const type=card.dataset.category;
  const match=title.includes(q)&&(category==='all'||category===type);
  card.hidden=!match;if(match)visible++;
 });
 emptyState.hidden=visible!==0;
}
searchInput.addEventListener('input',filterCards);
categoryFilter.addEventListener('change',filterCards);

const dialog=document.getElementById('detailsDialog');
const dialogTitle=document.getElementById('dialogTitle');
const dialogDesc=document.getElementById('dialogDesc');
function openDetails(card){
 dialogTitle.textContent=card.dataset.title||'تفاصيل';
 dialogDesc.textContent=card.dataset.desc||'معلومات إضافية حول هذا المحتوى.';
 if(typeof dialog.showModal==='function')dialog.showModal();
 else alert(dialogTitle.textContent+'\n\n'+dialogDesc.textContent);
}
document.querySelectorAll('.game-card,.feature-card').forEach(card=>{
 card.addEventListener('click',()=>openDetails(card));
 card.addEventListener('keydown',e=>{if(e.key==='Enter')openDetails(card)});
});
document.getElementById('dialogClose').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
