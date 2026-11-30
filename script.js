// GANTI nomor berikut dengan nomor WhatsApp toko. Gunakan kode negara 62 tanpa tanda + atau spasi.
const WHATSAPP_NUMBER = "6285693532201";

const defaultProducts = [
  {id:1,code:"GRS-001",name:"Beras Premium",category:"Sembako",stock:45,unit:"kg",min:20},
  {id:2,code:"GRS-002",name:"Gula Pasir",category:"Sembako",stock:35,unit:"kg",min:15},
  {id:3,code:"GRS-003",name:"Minyak Goreng",category:"Sembako",stock:8,unit:"liter",min:10},
  {id:4,code:"GRS-004",name:"Tepung Terigu",category:"Bahan Kue",stock:24,unit:"kg",min:10},
  {id:5,code:"GRS-005",name:"Mi Instan",category:"Makanan",stock:0,unit:"dus",min:5},
  {id:6,code:"GRS-006",name:"Kopi Bubuk",category:"Minuman",stock:18,unit:"pak",min:8},
  {id:7,code:"GRS-007",name:"Sabun Cuci",category:"Kebutuhan Rumah",stock:22,unit:"pcs",min:10},
  {id:8,code:"GRS-008",name:"Air Mineral",category:"Minuman",stock:6,unit:"dus",min:8}
];

let products = loadProducts();
const rows = document.getElementById("productRows");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const dialog = document.getElementById("productDialog");
const form = document.getElementById("productForm");

function loadProducts(){
  try {
    const saved = localStorage.getItem("velostok_products");
    return saved ? JSON.parse(saved) : defaultProducts.map(p=>({...p}));
  } catch { return defaultProducts.map(p=>({...p})); }
}
function saveProducts(){ localStorage.setItem("velostok_products", JSON.stringify(products)); }
function statusOf(p){
  if(Number(p.stock)<=0) return "HABIS";
  if(Number(p.stock)<=Number(p.min)) return "HAMPIR HABIS";
  return "AMAN";
}
function waUrl(message){
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function setWhatsAppLinks(){
  const message = "Halo VeloStok, saya ingin bertanya tentang produk dan pemesanan grosir.";
  ["heroWa","priceWa","contactWa"].forEach(id=>document.getElementById(id).href=waUrl(message));
}
function refreshCategories(){
  const current=categoryFilter.value;
  const categories=[...new Set(products.map(p=>p.category))].sort();
  categoryFilter.innerHTML='<option value="">Semua kategori</option>'+categories.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  categoryFilter.value=categories.includes(current)?current:"";
}
function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function render(){
  refreshCategories();
  const query=searchInput.value.trim().toLowerCase();
  const category=categoryFilter.value;
  const filtered=products.filter(p=>(!category||p.category===category)&&[p.code,p.name,p.category].some(v=>String(v).toLowerCase().includes(query)));
  rows.innerHTML=filtered.length?filtered.map(p=>{
    const status=statusOf(p);
    const cls=status==="AMAN"?"safe":status==="HABIS"?"empty":"low";
    return `<tr>
      <td class="code-cell">${escapeHtml(p.code)}</td><td><strong>${escapeHtml(p.name)}</strong></td>
      <td>${escapeHtml(p.category)}</td><td><strong>${Number(p.stock)}</strong></td>
      <td>${escapeHtml(p.unit)}</td><td>${Number(p.min)}</td>
      <td><span class="status ${cls}">${status}</span></td>
      <td><div class="action-group">
        <button class="small-btn" data-action="edit" data-id="${p.id}">Edit</button>
        <button class="small-btn" data-action="wa" data-id="${p.id}">Restok WA</button>
        <button class="small-btn" data-action="delete" data-id="${p.id}" aria-label="Hapus ${escapeHtml(p.name)}">×</button>
      </div></td></tr>`;
  }).join(""):'<tr><td colspan="8" style="text-align:center;padding:28px;color:#6b7972">Barang tidak ditemukan.</td></tr>';
  const safe=products.filter(p=>statusOf(p)==="AMAN").length;
  const low=products.filter(p=>statusOf(p)==="HAMPIR HABIS").length;
  const empty=products.filter(p=>statusOf(p)==="HABIS").length;
  document.getElementById("summaryBanner").textContent=`${low+empty} barang perlu diperhatikan: ${low} hampir habis dan ${empty} habis. Segera cek kebutuhan restok!`;
  document.getElementById("heroTotal").textContent=products.length;
  document.getElementById("heroSafe").textContent=safe;
  document.getElementById("heroLow").textContent=low;
  document.getElementById("heroEmpty").textContent=empty;
  saveProducts();
}
function showToast(message){
  const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2400);
}
function openAdd(){
  form.reset();document.getElementById("editId").value="";
  document.getElementById("dialogTitle").textContent="Tambah Barang";
  document.getElementById("productStock").value=0;document.getElementById("productMin").value=5;
  dialog.showModal();
}
function openEdit(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  document.getElementById("editId").value=p.id;
  document.getElementById("productCode").value=p.code;
  document.getElementById("productName").value=p.name;
  document.getElementById("productCategory").value=p.category;
  document.getElementById("productStock").value=p.stock;
  document.getElementById("productUnit").value=p.unit;
  document.getElementById("productMin").value=p.min;
  document.getElementById("dialogTitle").textContent="Edit Barang";
  dialog.showModal();
}
document.getElementById("addProductBtn").addEventListener("click",openAdd);
document.getElementById("closeDialog").addEventListener("click",()=>dialog.close());
document.getElementById("cancelDialog").addEventListener("click",()=>dialog.close());
form.addEventListener("submit",event=>{
  event.preventDefault();
  const id=document.getElementById("editId").value;
  const item={id:id?Number(id):Date.now(),code:document.getElementById("productCode").value.trim(),name:document.getElementById("productName").value.trim(),category:document.getElementById("productCategory").value.trim(),stock:Number(document.getElementById("productStock").value),unit:document.getElementById("productUnit").value.trim(),min:Number(document.getElementById("productMin").value)};
  if(products.some(p=>p.code.toLowerCase()===item.code.toLowerCase()&&p.id!==item.id)){showToast("Kode barang sudah digunakan.");return;}
  if(id) products=products.map(p=>p.id===item.id?item:p); else products.push(item);
  dialog.close();render();showToast("Data barang berhasil disimpan.");
});
rows.addEventListener("click",event=>{
  const button=event.target.closest("button[data-action]");if(!button)return;
  const id=Number(button.dataset.id), action=button.dataset.action;
  const p=products.find(x=>x.id===id);if(!p)return;
  if(action==="edit")openEdit(id);
  if(action==="delete"&&confirm(`Hapus ${p.name} dari katalog?`)){products=products.filter(x=>x.id!==id);render();showToast("Barang berhasil dihapus.");}
  if(action==="wa"){
    const message=`Halo VeloStok, mohon info/restok untuk ${p.name}. Stok saat ini ${p.stock} ${p.unit}, stok minimum ${p.min} ${p.unit}.`;
    window.open(waUrl(message),"_blank","noopener");
  }
});
searchInput.addEventListener("input",render);
categoryFilter.addEventListener("change",render);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
setWhatsAppLinks();render();
