
let products=[],categories=[],adminEmail='',adminPassword='',featuredDraft=new Set(),adminWholesalePricing={};const $=id=>document.getElementById(id);function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function call(fn,...args){return new Promise((resolve,reject)=>google.script.run.withSuccessHandler(resolve).withFailureHandler(e=>reject(new Error(e.message||e)))[fn](...args));}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCatalog();closeFeaturedManager();closeWholesale();closeAdminLogin();closeAdminPortal();}});
async function load(){try{const d=await call('getPublicCatalog');products=d.products||[];categories=d.categories||[];renderFilters();render();if(adminPassword){renderManage();loadAdminWholesalePricing();}}catch(e){$('message').textContent=e.message;}}

let catalogOpen=false;
function showCatalog(){
 catalogOpen=true;$('catalogView').classList.add('is-open');$('catalogView').setAttribute('aria-hidden','false');
 $('catalogSearch').value=$('search').value||'';renderFilters();renderCatalogModal();
 document.body.classList.add('modal-open');setTimeout(()=>$('catalogSearch').focus(),80);
}
function closeCatalog(){
 catalogOpen=false;$('catalogView').classList.remove('is-open');$('catalogView').setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');
}
function showHome(){closeCatalog();$('search').value='';$('catalogSearch').value='';$('category').value='';renderFilters();}
function homeSearchChanged(){if($('search').value.trim()){showCatalog();$('catalogSearch').value=$('search').value;renderCatalogModal();}}
function syncCatalogSearch(){$('search').value=$('catalogSearch').value;renderCatalogModal();}
function renderCatalogModal(){
 if(!catalogOpen)return;
 const q=$('catalogSearch').value.trim().toLowerCase().split(/\\s+/).filter(Boolean),cat=$('category').value;
 const rows=products.filter(p=>(!cat||p.category===cat)&&q.every(t=>(p.brand+' '+p.model+' '+p.variants+' '+p.category).toLowerCase().includes(t)));
 $('count').textContent=`${rows.length} of ${products.length} product listings`;
 $('message').classList.toggle('hidden',rows.length>0);$('message').textContent='No matching products. Try another search.';
 $('grid').innerHTML=rows.map(p=>`<article class="card"><div class="photo">${p.photo?`<img src="${esc(p.photo)}" alt="${esc(p.model)}" loading="lazy" onerror="this.outerHTML='<div class=placeholder>Photo unavailable</div>'">`:'<div class="placeholder">Product photo pending</div>'}</div><div class="details"><div class="eyebrow">${esc(p.brand)} · ${esc(p.category)}</div><h2>${esc(p.model)}</h2><div class="variants">${esc(p.variants)}</div>${p.price?`<div class="price">${esc(p.price)}</div>`:''}${p.note?`<div class="note">${esc(p.note)}</div>`:''}<div class="status">${p.verified?'Photo confirmed by AE Home':(p.photo?'Reference photo · exact variant to confirm':'Actual photo pending')}</div></div></article>`).join('');
}
function renderCategoryBrowse(){
 const host=$('categoryBrowse');if(!host)return;
 host.innerHTML='<button type="button" class="category-chip '+(!$('category').value?'active':'')+'" onclick="chooseCategory(\'\')">All categories</button>'+
 categories.map(cat=>`<button type="button" class="category-chip ${$('category').value===cat?'active':''}" onclick="chooseCategory(${JSON.stringify(cat)})">${esc(cat)}</button>`).join('');
}
function chooseCategory(cat){$('category').value=cat;renderCatalogModal();}
function renderFeatured(){
 const featured=products.filter(p=>p.featured && p.photo).slice(0,6);
 const section=$('featuredSection'),grid=$('featuredGrid');
 section.classList.remove('hidden');
 if(!featured.length){grid.innerHTML='<p class="hint">Featured products will appear here when selected by AE Home.</p>';return;}
 grid.innerHTML=featured.map((p,i)=>`<button type="button" class="featured-item" onclick="openFeatured(${i})"><div class="featured-photo"><img src="${esc(p.photo)}" alt="${esc(p.model)}" loading="lazy" onerror="this.closest('.featured-item').classList.add('hidden')"></div><div class="featured-meta"><small>${esc(p.category||'AE Home')}</small><strong>${esc(p.model)}</strong></div></button>`).join('');
}
function openFeatured(index){
 const featured=products.filter(p=>p.featured && p.photo).slice(0,6),p=featured[index];if(!p)return;
 showCatalog();$('search').value=p.model;$('catalogSearch').value=p.model;$('category').value='';renderCatalogModal();$('catalogSearch').focus();
}
function renderFilters(){
 const c=$('category'),old=c.value,sorted=[...categories].sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'}));
 c.innerHTML='<option value="">All categories (A–Z)</option>'+sorted.map(x=>`<option>${esc(x)}</option>`).join('');
 if(sorted.includes(old))c.value=old;
 $('categoryInput').innerHTML=sorted.map(x=>`<option>${esc(x)}</option>`).join('');
 const fc=$('featuredCategory'),fOld=fc.value;
 fc.innerHTML='<option value="">All categories (A–Z)</option>'+sorted.map(x=>`<option>${esc(x)}</option>`).join('');
 if(sorted.includes(fOld))fc.value=fOld;
}
function resetFilters(){$('search').value='';$('catalogSearch').value='';$('category').value='';renderFilters();if(catalogOpen)renderCatalogModal();renderFeatured();}
function render(){renderFeatured();if(catalogOpen)renderCatalogModal();}
function openAdminLogin(){
 $('loginPanel').classList.add('is-open');$('loginPanel').setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
 setTimeout(()=>$('adminEmail').focus(),60);
}
function closeAdminLogin(){
 if(document.activeElement&&$('loginPanel').contains(document.activeElement))document.activeElement.blur();
 $('loginPanel').classList.remove('is-open');$('loginPanel').setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');
}
function closeAdminPortal(){
 if(document.activeElement&&$('adminPanel').contains(document.activeElement))document.activeElement.blur();
 $('adminPanel').classList.remove('is-open');$('adminPanel').setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');
}
async function login(){
 const e=$('adminEmail').value.trim().toLowerCase(),p=$('password').value;
 if(!e||!p){$('loginMsg').textContent='Enter your admin email and password.';return;}
 try{
  if(await call('isAdmin',e,p)){
   adminEmail=e;adminPassword=p;closeAdminLogin();
   $('adminPanel').classList.add('is-open');$('adminPanel').setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
   renderManage();loadWholesaleApplications();loadAdminWholesalePricing();$('loginMsg').textContent='';
  }else $('loginMsg').textContent='Incorrect password.';
 }catch(err){$('loginMsg').textContent=err.message;}
}
function logout(){
 adminEmail='';adminPassword='';closeAdminPortal();$('password').value='';clearForm();
}
async function loadAdminWholesalePricing(){
 if(!adminEmail||!adminPassword)return;
 try{
  const rows=await call('getAdminWholesalePricing',adminEmail,adminPassword);
  adminWholesalePricing={};rows.forEach(x=>adminWholesalePricing[x.id]=x);
 }catch(e){console.warn('Could not load private wholesale pricing:',e.message);}
}
function clearForm(){$('productEditorTitle').textContent='Add Product';['pid','brandInput','modelInput','variantsInput','priceInput','wholesalePriceInput','photoInput','noteInput'].forEach(id=>$(id).value='');$('photoFile').value='';$('wholesaleMOQInput').value='1';$('wholesaleEnabledInput').checked=false;$('verifiedInput').checked=false;$('featuredInput').checked=false;showPhotoPreview('');if(categories.length)$('categoryInput').value=categories[0];}
async function editProduct(id){
 const p=products.find(x=>String(x.id)===String(id));if(!p){alert('Product not found in the current catalog. Please refresh and try again.');return;}
 try{
  if(!adminWholesalePricing[id]&&adminEmail&&adminPassword)await loadAdminWholesalePricing();
  const wp=adminWholesalePricing[id]||{};$('productEditorTitle').textContent='Edit Product';
  $('pid').value=p.id;$('brandInput').value=p.brand||'';$('categoryInput').value=p.category||'';
  $('modelInput').value=p.model||'';$('variantsInput').value=p.variants||'';$('priceInput').value=p.price||'';
  $('wholesalePriceInput').value=wp.wholesalePrice||'';$('wholesaleMOQInput').value=wp.wholesaleMOQ||1;
  $('wholesaleEnabledInput').checked=!!wp.wholesaleEnabled;$('photoInput').value=p.photo||'';
  $('photoFile').value='';showPhotoPreview(p.photo||'');$('noteInput').value=p.note||'';
  $('verifiedInput').checked=!!p.verified;$('featuredInput').checked=!!p.featured;
  const modal=$('#adminPanel .admin-portal-dialog'),editor=$('productEditor');
  if(modal&&editor){const top=editor.offsetTop-12;modal.scrollTo({top:Math.max(0,top),behavior:'smooth'});}
  $('productEditorTitle').scrollIntoView({block:'nearest',behavior:'smooth'});
  setTimeout(()=>$('modelInput').focus({preventScroll:true}),250);
 }catch(err){alert('Unable to open product for editing: '+(err&&err.message?err.message:String(err)));}
}
function showPhotoPreview(url){const img=$('photoPreview'),msg=$('photoPreviewText');if(!url){img.hidden=true;img.removeAttribute('src');msg.textContent='Paste an image link to preview it here.';return;}img.hidden=false;msg.textContent='Loading image preview…';img.onload=()=>{msg.textContent='Image preview loaded.';};img.onerror=()=>{img.hidden=true;msg.textContent='Preview unavailable. Use a direct public image link, not a Facebook post URL.';};img.src=url;}
async function saveProduct(){const saveBtn=document.querySelector('#adminPanel button[onclick="saveProduct()"]');try{if(saveBtn){saveBtn.disabled=true;saveBtn.textContent='Saving…';}const file=$('photoFile').files[0];let photo=$('photoInput').value.trim();if(file){photo=await readUpload(file);}if(photo&&!/^https:\/\//i.test(photo))throw new Error('Please paste a complete public https:// image URL.');if(photo&&/(facebook\.com\/(photo|posts|share)|fb\.com\/)/i.test(photo))throw new Error('That looks like a Facebook post/share link, not a direct image link. Open the photo itself and copy its image address.');const p={id:$('pid').value,brand:$('brandInput').value.trim(),category:$('categoryInput').value,model:$('modelInput').value.trim(),variants:$('variantsInput').value.trim(),price:$('priceInput').value.trim(),wholesalePrice:$('wholesalePriceInput').value.trim(),wholesaleMOQ:Number($('wholesaleMOQInput').value||1),wholesaleEnabled:$('wholesaleEnabledInput').checked,photo,verified:$('verifiedInput').checked,featured:$('featuredInput').checked,note:$('noteInput').value.trim()};if(!p.model)throw new Error('Product model is required.');await call('saveProduct',adminEmail,adminPassword,p);clearForm();await load();alert('Product saved successfully.');}catch(e){alert('Could not save product: '+(e&&e.message?e.message:String(e)));}finally{if(saveBtn){saveBtn.disabled=false;saveBtn.textContent='Save product';}}}
function readUpload(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=async()=>{try{resolve(await call('uploadProductImage',adminEmail,adminPassword,r.result,file.name));}catch(e){reject(e);}};r.onerror=()=>reject(new Error('Could not read image.'));r.readAsDataURL(file);});}
async function addCategory(){try{const name=$('newCategory').value.trim();categories=await call('addCategory',adminEmail,adminPassword,name);$('newCategory').value='';renderFilters();alert('Category added.');}catch(e){alert(e.message);}}
async function removeProduct(id){if(!confirm('Delete this product?'))return;try{await call('deleteProduct',adminEmail,adminPassword,id);await load();}catch(e){alert(e.message);}}
function openFeaturedManager(){
 if(!adminPassword){alert('Please unlock AE Home Admin first.');return;}
 $('featuredSearch').value='';$('featuredCategory').value='';featuredDraft=new Set(products.filter(p=>p.featured).map(p=>p.id));
 renderFeaturedPicker();$('featuredManager').classList.add('is-open');$('featuredManager').setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
}
function closeFeaturedManager(){$('featuredManager').classList.remove('is-open');$('featuredManager').setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');}
function renderFeaturedPicker(){
 const q=$('featuredSearch').value.trim().toLowerCase(),cat=$('featuredCategory').value;
 const rows=products.filter(p=>(!cat||p.category===cat)&&(!q||(p.brand+' '+p.model+' '+p.category).toLowerCase().includes(q)));
 $('featuredSelectedCount').textContent=featuredDraft.size+' of 6 selected';
 $('featuredPickerList').innerHTML=rows.map(p=>`<div class="feature-picker-item"><img src="${esc(p.photo||'')}" alt="" onerror="this.style.visibility='hidden'"><label><input type="checkbox" data-feature-id="${esc(p.id)}" ${featuredDraft.has(p.id)?'checked':''} onchange="featureSelectionChanged(this)"> <span>${esc(p.model)}<br><small>${esc(p.brand)} · ${esc(p.category)}</small></span></label></div>`).join('')||'<p class="hint">No products found.</p>';
}
function featureSelectionChanged(el){
 const id=el.getAttribute('data-feature-id');
 if(el.checked)featuredDraft.add(id);else featuredDraft.delete(id);
 if(featuredDraft.size>6){featuredDraft.delete(id);el.checked=false;alert('You can select up to four featured products.');}
 $('featuredSelectedCount').textContent=featuredDraft.size+' of 6 selected';
}
function clearFeaturedSelection(){featuredDraft.clear();renderFeaturedPicker();$('featuredSelectedCount').textContent='0 of 6 selected';}
async function saveFeaturedSelection(){
 const status=$('featuredSaveStatus');
 const saveButton=document.querySelector('#featuredManager button[onclick="saveFeaturedSelection()"]');
 if(saveButton){saveButton.disabled=true;saveButton.textContent='Saving…';}
 status.textContent='Saving featured products…';
 try{
  const selectedIds=featuredDraft;
  if(selectedIds.size>6)throw new Error('Select no more than six featured products.');
  for(const p of products){
   const desired=selectedIds.has(p.id);
   if(!!p.featured!==desired){
    await call('saveProduct',adminEmail,adminPassword,{...p,featured:desired});
   }
  }
  await load();featuredDraft=new Set(products.filter(p=>p.featured).map(p=>p.id));renderFeaturedPicker();status.textContent='Featured products saved.';
 }catch(e){status.textContent='Could not save featured products: '+(e&&e.message?e.message:String(e));}
 finally{if(saveButton){saveButton.disabled=false;saveButton.textContent='Save Featured Products';}}
}
function renderManage(){
 const host=$('manageRows');
 if(!host)return;
 host.innerHTML=products.map(p=>`<tr><td>${esc(p.model)}</td><td>${esc(p.brand)}</td><td>${esc(p.category)}</td><td>${esc(p.price)}</td><td><div class="actions"><button class="btn" type="button" data-edit-product="${esc(p.id)}">Edit</button><button class="btn danger" type="button" data-delete-product="${esc(p.id)}">Delete</button></div></td></tr>`).join('');
}
function handleManageProductAction(event){
 const editButton=event.target.closest('[data-edit-product]');
 if(editButton){event.preventDefault();editProduct(editButton.getAttribute('data-edit-product'));return;}
 const deleteButton=event.target.closest('[data-delete-product]');
 if(deleteButton){event.preventDefault();removeProduct(deleteButton.getAttribute('data-delete-product'));}
}


let partnerSessionEmail='';
function openWholesale(event){if(event)event.preventDefault();const section=$('wholesale');section.classList.remove('hidden');section.classList.add('is-open');section.setAttribute('aria-hidden','false');document.body.classList.add('wholesale-open');$('partnerMessage').textContent='';window.setTimeout(()=>{const first=$('partnerName');if(first)first.focus();},50);}
function closeWholesale(){const section=$('wholesale');if(!section)return;section.classList.remove('is-open');section.classList.add('hidden');section.setAttribute('aria-hidden','true');document.body.classList.remove('wholesale-open');const loginPanel=$('partnerLogin');if(loginPanel)loginPanel.classList.add('hidden');}
function togglePartnerLogin(){$('partnerLogin').classList.toggle('hidden');}
async function submitPartnerApplication(){
 const p={name:$('partnerName').value.trim(),business:$('partnerBusiness').value.trim(),address:$('partnerAddress').value.trim(),contact:$('partnerContact').value.trim(),email:$('partnerEmail').value.trim().toLowerCase(),password:$('partnerPassword').value,businessType:$('partnerType').value};
 const msg=$('partnerMessage');msg.textContent='Submitting application…';
 try{const r=await call('submitWholesaleApplication',p);msg.textContent=r.message;['partnerName','partnerBusiness','partnerAddress','partnerContact','partnerEmail','partnerPassword'].forEach(id=>$(id).value='');}
 catch(e){msg.textContent=e.message;}
}
async function partnerLogin(){
 const email=$('partnerLoginEmail').value.trim(),password=$('partnerLoginPassword').value,msg=$('partnerLoginMessage');
 msg.textContent='Checking account…';
 try{const r=await call('wholesalePartnerLogin',email,password);partnerSessionEmail=email;$('partnerLogin').classList.add('hidden');$('partnerMessage').textContent='';renderPartnerProducts(r.products||[]);closeWholesale();openPartnerPortal();msg.textContent='';}
 catch(e){msg.textContent=e.message;}
}
function formatPeso(value){const raw=String(value??'').replace(/[^0-9.]/g,'');const n=Number(raw);return Number.isFinite(n)&&raw!==''?'₱'+n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}):'₱'+String(value||'0');}
function openPartnerPortal(){const m=$('partnerPortalModal');m.classList.add('is-open');m.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');}
function closePartnerPortal(){const m=$('partnerPortalModal');m.classList.remove('is-open');m.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');}
function renderPartnerProducts(rows){
 $('partnerProducts').innerHTML=rows.map(p=>`<div class="partner-product">${p.photo?`<img src="${esc(p.photo)}" alt="${esc(p.model)}" style="width:100%;height:145px;object-fit:contain" loading="lazy">`:''}<small>${esc(p.brand)} · ${esc(p.category)}</small><strong>${esc(p.model)}</strong><small>${esc(p.variants)}</small><div class="partner-wholesale-price">${formatPeso(p.wholesalePrice)}</div><div class="hint">Minimum order: ${Number(p.wholesaleMOQ||1)} unit(s)</div></div>`).join('')||'<p>No wholesale products are currently available. Please check again later.</p>';
}
function partnerLogout(){partnerSessionEmail='';closePartnerPortal();$('partnerLogin').classList.remove('hidden');$('partnerLoginPassword').value='';openWholesale();}
async function loadWholesaleApplications(){
 if(!adminEmail||!adminPassword)return;
 try{const rows=await call('getWholesaleApplications',adminEmail,adminPassword);$('adminApplications').classList.remove('hidden');
 $('applicationRows').innerHTML=rows.length?`<table><thead><tr><th>Name / Business</th><th>Contact</th><th>Address</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows.map(a=>`<tr><td><strong>${esc(a.name)}</strong><br>${esc(a.business||a.businessType)}<br>${esc(a.email)}</td><td>${esc(a.contact)}</td><td>${esc(a.address)}</td><td>${esc(a.status)}</td><td>${a.status==='Pending'?`<button class="btn primary" onclick="reviewPartner('${a.id}','Approved')">Approve</button> <button class="btn danger" onclick="reviewPartner('${a.id}','Rejected')">Reject</button>`:''}</td></tr>`).join('')}</tbody></table>`:'<p class="hint">No wholesale applications yet.</p>';
 }catch(e){$('applicationRows').textContent=e.message;}
}
async function reviewPartner(id,status){if(!confirm(status+' this wholesale application?'))return;try{await call('reviewWholesaleApplication',adminEmail,adminPassword,id,status);loadWholesaleApplications();}catch(e){alert(e.message);}}

$('manageRows').addEventListener('click',handleManageProductAction);document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('partnerPortalModal').classList.contains('is-open'))partnerLogout();else if($('wholesale').classList.contains('is-open'))closeWholesale();}});$('search').addEventListener('input',render);$('category').addEventListener('change',render);$('photoInput').addEventListener('input',()=>showPhotoPreview($('photoInput').value.trim()));$('photoFile').addEventListener('change',()=>{if($('photoFile').files[0])$('photoInput').value='';});load();
