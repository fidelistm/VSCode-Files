/* ===== STORE ===== */
const Store = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
  },
  set(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },
  nextId(key) {
    const items = this.get(key);
    return items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
  }
};

/* ===== SEED DATA ===== */
function seedData() {
  if (Store.get('seeded').length) return;

  Store.set('customers', [
    { id:1, name:'Alice Johnson', email:'alice@techcorp.com', phone:'555-0101', company:'TechCorp', address:'123 Main St, SF, CA', createdAt:'2026-01-15' },
    { id:2, name:'Bob Martinez', email:'bob@designhub.io', phone:'555-0102', company:'DesignHub', address:'456 Oak Ave, LA, CA', createdAt:'2026-02-03' },
    { id:3, name:'Carol White', email:'carol@greenbuild.com', phone:'555-0103', company:'GreenBuild', address:'789 Pine Rd, Austin, TX', createdAt:'2026-02-20' },
    { id:4, name:'David Lee', email:'david@fastlogistics.com', phone:'555-0104', company:'FastLogistics', address:'321 Elm St, NYC, NY', createdAt:'2026-03-07' },
    { id:5, name:'Eva Chen', email:'eva@skymedical.org', phone:'555-0105', company:'SkyMedical', address:'654 Cedar Blvd, Boston, MA', createdAt:'2026-04-12' },
    { id:6, name:'Frank Brown', email:'frank@retail360.com', phone:'555-0106', company:'Retail360', address:'987 Maple Dr, Chicago, IL', createdAt:'2026-05-08' }
  ]);

  Store.set('products', [
    { id:1, name:'Pro Laptop', category:'Electronics', price:1299.99, stock:14, emoji:'💻', description:'High-performance business laptop' },
    { id:2, name:'Wireless Mouse', category:'Electronics', price:49.99, stock:67, emoji:'🖱️', description:'Ergonomic wireless mouse' },
    { id:3, name:'Desk Chair', category:'Furniture', price:399.99, stock:8, emoji:'🪑', description:'Ergonomic office chair' },
    { id:4, name:'Standing Desk', category:'Furniture', price:699.99, stock:5, emoji:'🪵', description:'Height-adjustable standing desk' },
    { id:5, name:'Notebook Pack', category:'Stationery', price:12.99, stock:200, emoji:'📓', description:'Pack of 5 premium notebooks' },
    { id:6, name:'Monitor 27"', category:'Electronics', price:449.99, stock:21, emoji:'🖥️', description:'4K UHD business monitor' },
    { id:7, name:'Pen Set', category:'Stationery', price:8.99, stock:7, emoji:'🖊️', description:'Pack of 10 ballpoint pens' },
    { id:8, name:'Filing Cabinet', category:'Furniture', price:229.99, stock:3, emoji:'🗄️', description:'3-drawer steel filing cabinet' }
  ]);

  Store.set('invoices', [
    { id:1, number:'INV-0001', customerId:1, date:'2026-03-01', dueDate:'2026-03-31', status:'paid',    items:[{description:'Pro Laptop x2',qty:2,price:1299.99},{description:'Wireless Mouse x2',qty:2,price:49.99}], notes:'Thank you!' },
    { id:2, number:'INV-0002', customerId:2, date:'2026-04-05', dueDate:'2026-05-05', status:'paid',    items:[{description:'Desk Chair x3',qty:3,price:399.99}], notes:'' },
    { id:3, number:'INV-0003', customerId:3, date:'2026-05-10', dueDate:'2026-06-10', status:'pending', items:[{description:'Standing Desk x1',qty:1,price:699.99},{description:'Monitor 27" x2',qty:2,price:449.99}], notes:'Priority order' },
    { id:4, number:'INV-0004', customerId:4, date:'2026-05-20', dueDate:'2026-06-20', status:'overdue', items:[{description:'Notebook Pack x10',qty:10,price:12.99},{description:'Pen Set x20',qty:20,price:8.99}], notes:'' },
    { id:5, number:'INV-0005', customerId:5, date:'2026-06-01', dueDate:'2026-07-01', status:'paid',    items:[{description:'Pro Laptop x1',qty:1,price:1299.99},{description:'Monitor 27" x1',qty:1,price:449.99}], notes:'' },
    { id:6, number:'INV-0006', customerId:6, date:'2026-06-15', dueDate:'2026-07-15', status:'pending', items:[{description:'Filing Cabinet x2',qty:2,price:229.99},{description:'Desk Chair x4',qty:4,price:399.99}], notes:'Net 30' },
    { id:7, number:'INV-0007', customerId:1, date:'2026-07-01', dueDate:'2026-08-01', status:'draft',   items:[{description:'Wireless Mouse x5',qty:5,price:49.99}], notes:'Draft — confirm quantities' },
    { id:8, number:'INV-0008', customerId:3, date:'2026-07-20', dueDate:'2026-08-20', status:'paid',    items:[{description:'Notebook Pack x20',qty:20,price:12.99}], notes:'' }
  ]);

  Store.set('employees', [
    { id:1, name:'Sarah Thompson', role:'Software Engineer', department:'Engineering', email:'sarah@bizmanager.com', phone:'555-1001', salary:95000, startDate:'2024-03-01', status:'active' },
    { id:2, name:'Mike Davis', role:'Product Manager', department:'Product', email:'mike@bizmanager.com', phone:'555-1002', salary:110000, startDate:'2023-09-15', status:'active' },
    { id:3, name:'Lisa Wang', role:'UI/UX Designer', department:'Design', email:'lisa@bizmanager.com', phone:'555-1003', salary:88000, startDate:'2024-06-01', status:'active' },
    { id:4, name:'Tom Harris', role:'Sales Executive', department:'Sales', email:'tom@bizmanager.com', phone:'555-1004', salary:75000, startDate:'2023-01-10', status:'active' },
    { id:5, name:'Nina Patel', role:'Accountant', department:'Finance', email:'nina@bizmanager.com', phone:'555-1005', salary:82000, startDate:'2024-01-20', status:'inactive' }
  ]);

  Store.set('seeded', [true]);
}

/* ===== HELPERS ===== */
function fmt(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function invoiceTotal(inv) {
  return inv.items.reduce((s, it) => s + it.qty * it.price, 0);
}
function statusBadge(s) {
  return `<span class="status-badge status-${s}">${s}</span>`;
}
function avatarColor(name) {
  const colors = ['#4f46e5','#10b981','#f59e0b','#ef4444','#8b5cf6','#3b82f6','#ec4899','#14b8a6'];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return colors[Math.abs(h) % colors.length];
}
function initials(name) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}
function last12Months() {
  const months = [];
  const now = new Date(2026, 7, 1); // Aug 2026
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({ label: d.toLocaleString('default', { month: 'short', year: '2-digit' }), year: d.getFullYear(), month: d.getMonth() });
  }
  return months;
}
function destroyChart(id) {
  const existing = Chart.getChart(id);
  if (existing) existing.destroy();
}
function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ===== APP CORE ===== */
const App = (() => {
  let _currentPage = 'dashboard';
  let _modalSaveFn = null;

  function navigate(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const pg = document.getElementById('page-' + page);
    if (!pg) return;
    pg.classList.add('active');
    const nav = document.querySelector(`.nav-item[data-page="${page}"]`);
    if (nav) nav.classList.add('active');
    const titles = { dashboard:'Dashboard', customers:'Customers', products:'Products', invoices:'Invoices', employees:'Employees', reports:'Reports' };
    document.getElementById('pageTitle').textContent = titles[page] || page;
    _currentPage = page;

    if (page === 'dashboard') DashboardModule.render();
    if (page === 'customers') CustomerModule.render();
    if (page === 'products')  ProductModule.render();
    if (page === 'invoices')  InvoiceModule.render();
    if (page === 'employees') EmployeeModule.render();
    if (page === 'reports')   ReportsModule.render();

    if (window.innerWidth <= 768) document.getElementById('sidebar').classList.remove('open');
  }

  function openModal(title, bodyHTML, onSave) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHTML;
    _modalSaveFn = onSave;
    document.getElementById('modalOverlay').classList.add('open');
    document.getElementById('modalSave').onclick = () => { if (_modalSaveFn) _modalSaveFn(); };
  }

  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    _modalSaveFn = null;
  }

  function toast(msg, type = 'success') {
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    const icons = { success:'fa-circle-check', error:'fa-circle-xmark', warning:'fa-triangle-exclamation' };
    t.innerHTML = `<i class="fa-solid ${icons[type] || icons.success}"></i> ${escHtml(msg)}`;
    document.getElementById('toastContainer').appendChild(t);
    setTimeout(() => t.remove(), 3000);
  }

  function currentPage() { return _currentPage; }

  return { navigate, openModal, closeModal, toast, currentPage };
})();

/* ===== DASHBOARD ===== */
const DashboardModule = (() => {
  function render() {
    const customers = Store.get('customers');
    const products  = Store.get('products');
    const invoices  = Store.get('invoices');
    const paidInvs  = invoices.filter(i => i.status === 'paid');
    const revenue   = paidInvs.reduce((s, i) => s + invoiceTotal(i), 0);

    document.getElementById('kpi-revenue').textContent   = fmt(revenue);
    document.getElementById('kpi-customers').textContent = customers.length;
    document.getElementById('kpi-invoices').textContent  = invoices.length;
    document.getElementById('kpi-products').textContent  = products.length;

    renderRecentInvoices(invoices, customers);
    renderLowStock(products);
    renderRevenueChart(invoices);
    renderStatusChart(invoices);

    document.getElementById('revenueFilter').onchange = function() {
      renderRevenueChart(invoices, parseInt(this.value));
    };
  }

  function renderRecentInvoices(invoices, customers) {
    const tbody = document.getElementById('recentInvoices');
    const recent = [...invoices].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    tbody.innerHTML = recent.map(inv => {
      const c = customers.find(c => c.id === inv.customerId);
      return `<tr>
        <td><strong>${escHtml(inv.number)}</strong></td>
        <td>${escHtml(c ? c.name : 'Unknown')}</td>
        <td>${fmt(invoiceTotal(inv))}</td>
        <td>${statusBadge(inv.status)}</td>
      </tr>`;
    }).join('') || '<tr><td colspan="4" style="text-align:center;color:var(--text-muted)">No invoices</td></tr>';
  }

  function renderLowStock(products) {
    const tbody = document.getElementById('lowStockProducts');
    const low = products.filter(p => p.stock < 10).sort((a, b) => a.stock - b.stock);
    tbody.innerHTML = low.map(p => `<tr>
      <td>${escHtml(p.emoji)} ${escHtml(p.name)}</td>
      <td>${escHtml(p.category)}</td>
      <td><span style="color:${p.stock <= 5 ? 'var(--red)' : 'var(--orange)'};font-weight:700">${p.stock}</span></td>
    </tr>`).join('') || '<tr><td colspan="3" style="text-align:center;color:var(--text-muted)">All products well stocked!</td></tr>';
  }

  function renderRevenueChart(invoices, months = 6) {
    destroyChart('revenueChart');
    const all12 = last12Months();
    const slice = all12.slice(all12.length - months);
    const data = slice.map(m => {
      return invoices
        .filter(i => i.status === 'paid' && new Date(i.date).getFullYear() === m.year && new Date(i.date).getMonth() === m.month)
        .reduce((s, i) => s + invoiceTotal(i), 0);
    });
    new Chart(document.getElementById('revenueChart'), {
      type: 'bar',
      data: {
        labels: slice.map(m => m.label),
        datasets: [{ label: 'Revenue', data, backgroundColor: 'rgba(79,70,229,.7)', borderColor: 'rgba(79,70,229,1)', borderWidth: 2, borderRadius: 6 }]
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => '$' + v.toLocaleString() } } } }
    });
  }

  function renderStatusChart(invoices) {
    destroyChart('invoiceStatusChart');
    const statuses = ['paid','pending','overdue','draft'];
    const colors   = ['#10b981','#f59e0b','#ef4444','#94a3b8'];
    const counts   = statuses.map(s => invoices.filter(i => i.status === s).length);
    new Chart(document.getElementById('invoiceStatusChart'), {
      type: 'doughnut',
      data: { labels: statuses.map(s => s.charAt(0).toUpperCase() + s.slice(1)), datasets: [{ data: counts, backgroundColor: colors, borderWidth: 3, borderColor: '#fff', hoverOffset: 6 }] },
      options: { responsive: true, plugins: { legend: { position: 'bottom' } }, cutout: '65%' }
    });
  }

  return { render };
})();

/* ===== CUSTOMER MODULE ===== */
const CustomerModule = (() => {
  function customerSpend(id) {
    return Store.get('invoices')
      .filter(i => i.customerId === id)
      .reduce((s, i) => s + invoiceTotal(i), 0);
  }

  function render(filter = '') {
    let customers = Store.get('customers');
    if (filter) {
      const f = filter.toLowerCase();
      customers = customers.filter(c =>
        c.name.toLowerCase().includes(f) || c.email.toLowerCase().includes(f) ||
        c.company.toLowerCase().includes(f) || c.phone.includes(f)
      );
    }
    const tbody = document.getElementById('customersTable');
    const empty = document.getElementById('customersEmpty');
    if (!customers.length) { tbody.innerHTML = ''; empty.style.display = ''; return; }
    empty.style.display = 'none';
    tbody.innerHTML = customers.map(c => `<tr>
      <td><strong>${escHtml(c.name)}</strong></td>
      <td><a href="mailto:${escHtml(c.email)}" style="color:var(--primary)">${escHtml(c.email)}</a></td>
      <td>${escHtml(c.phone)}</td>
      <td>${escHtml(c.company)}</td>
      <td>${fmt(customerSpend(c.id))}</td>
      <td><div class="action-btns">
        <button class="action-btn" onclick="CustomerModule.openModal(${c.id})" title="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="action-btn danger" onclick="CustomerModule.delete(${c.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
      </div></td>
    </tr>`).join('');
  }

  function formHTML(c = {}) {
    return `<div class="form-grid">
      <div class="form-group"><label>Full Name *</label><input id="f-name" value="${escHtml(c.name||'')}" placeholder="Jane Smith" /></div>
      <div class="form-group"><label>Email *</label><input id="f-email" type="email" value="${escHtml(c.email||'')}" placeholder="jane@example.com" /></div>
      <div class="form-group"><label>Phone</label><input id="f-phone" value="${escHtml(c.phone||'')}" placeholder="555-0100" /></div>
      <div class="form-group"><label>Company</label><input id="f-company" value="${escHtml(c.company||'')}" placeholder="ACME Corp" /></div>
      <div class="form-group full"><label>Address</label><input id="f-address" value="${escHtml(c.address||'')}" placeholder="123 Main St, City, State" /></div>
    </div>`;
  }

  function openModal(id) {
    const c = id ? Store.get('customers').find(x => x.id === id) : {};
    App.openModal(id ? 'Edit Customer' : 'Add Customer', formHTML(c), () => save(id));
  }

  function save(id) {
    const name    = document.getElementById('f-name').value.trim();
    const email   = document.getElementById('f-email').value.trim();
    const phone   = document.getElementById('f-phone').value.trim();
    const company = document.getElementById('f-company').value.trim();
    const address = document.getElementById('f-address').value.trim();
    if (!name || !email) { App.toast('Name and email are required.', 'error'); return; }
    const customers = Store.get('customers');
    if (id) {
      const i = customers.findIndex(c => c.id === id);
      customers[i] = { ...customers[i], name, email, phone, company, address };
      App.toast('Customer updated.');
    } else {
      customers.push({ id: Store.nextId('customers'), name, email, phone, company, address, createdAt: new Date().toISOString().slice(0,10) });
      App.toast('Customer added.');
    }
    Store.set('customers', customers);
    App.closeModal();
    render(document.getElementById('customerSearch').value);
  }

  function del(id) {
    if (!confirm('Delete this customer? Their invoices will remain.')) return;
    const customers = Store.get('customers').filter(c => c.id !== id);
    Store.set('customers', customers);
    App.toast('Customer deleted.', 'warning');
    render(document.getElementById('customerSearch').value);
  }

  return { render, openModal, save, delete: del };
})();

/* ===== PRODUCT MODULE ===== */
const ProductModule = (() => {
  function getCategories() {
    return [...new Set(Store.get('products').map(p => p.category))].sort();
  }

  function populateCategoryFilter() {
    const sel = document.getElementById('categoryFilter');
    const current = sel.value;
    sel.innerHTML = '<option value="">All Categories</option>' +
      getCategories().map(c => `<option value="${escHtml(c)}" ${c===current?'selected':''}>${escHtml(c)}</option>`).join('');
  }

  function render(filter = '', category = '') {
    populateCategoryFilter();
    let products = Store.get('products');
    if (filter) { const f = filter.toLowerCase(); products = products.filter(p => p.name.toLowerCase().includes(f) || p.category.toLowerCase().includes(f)); }
    if (category) products = products.filter(p => p.category === category);
    const grid  = document.getElementById('productsGrid');
    const empty = document.getElementById('productsEmpty');
    if (!products.length) { grid.innerHTML = ''; empty.style.display = ''; return; }
    empty.style.display = 'none';
    grid.innerHTML = products.map(p => `<div class="product-card">
      <div class="product-emoji">${p.emoji || '📦'}</div>
      <div class="product-name">${escHtml(p.name)}</div>
      <div class="product-category">${escHtml(p.category)}</div>
      <div class="product-price">${fmt(p.price)}</div>
      <div class="product-stock ${p.stock < 10 ? 'low' : ''}">${p.stock < 10 ? '⚠️ ' : ''}${p.stock} in stock</div>
      <div class="product-actions">
        <button class="btn btn-outline btn-sm" onclick="ProductModule.openModal(${p.id})"><i class="fa-solid fa-pen"></i> Edit</button>
        <button class="btn btn-danger btn-sm" onclick="ProductModule.delete(${p.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('');
  }

  function formHTML(p = {}) {
    return `<div class="form-grid">
      <div class="form-group"><label>Product Name *</label><input id="f-name" value="${escHtml(p.name||'')}" placeholder="Wireless Mouse" /></div>
      <div class="form-group"><label>Emoji Icon</label><input id="f-emoji" value="${escHtml(p.emoji||'')}" placeholder="🖱️" maxlength="4" /></div>
      <div class="form-group"><label>Category *</label><input id="f-cat" value="${escHtml(p.category||'')}" placeholder="Electronics" list="cat-list" />
        <datalist id="cat-list">${getCategories().map(c=>`<option value="${escHtml(c)}">`).join('')}</datalist></div>
      <div class="form-group"><label>Price ($) *</label><input id="f-price" type="number" min="0" step="0.01" value="${p.price||''}" placeholder="49.99" /></div>
      <div class="form-group"><label>Stock Qty *</label><input id="f-stock" type="number" min="0" value="${p.stock||''}" placeholder="100" /></div>
      <div class="form-group full"><label>Description</label><textarea id="f-desc">${escHtml(p.description||'')}</textarea></div>
    </div>`;
  }

  function openModal(id) {
    const p = id ? Store.get('products').find(x => x.id === id) : {};
    App.openModal(id ? 'Edit Product' : 'Add Product', formHTML(p), () => save(id));
  }

  function save(id) {
    const name  = document.getElementById('f-name').value.trim();
    const emoji = document.getElementById('f-emoji').value.trim();
    const cat   = document.getElementById('f-cat').value.trim();
    const price = parseFloat(document.getElementById('f-price').value);
    const stock = parseInt(document.getElementById('f-stock').value);
    const desc  = document.getElementById('f-desc').value.trim();
    if (!name || !cat || isNaN(price) || isNaN(stock)) { App.toast('Fill in all required fields.', 'error'); return; }
    const products = Store.get('products');
    if (id) {
      const i = products.findIndex(p => p.id === id);
      products[i] = { ...products[i], name, emoji, category: cat, price, stock, description: desc };
      App.toast('Product updated.');
    } else {
      products.push({ id: Store.nextId('products'), name, emoji, category: cat, price, stock, description: desc });
      App.toast('Product added.');
    }
    Store.set('products', products);
    App.closeModal();
    render(document.getElementById('productSearch').value, document.getElementById('categoryFilter').value);
  }

  function del(id) {
    if (!confirm('Delete this product?')) return;
    Store.set('products', Store.get('products').filter(p => p.id !== id));
    App.toast('Product deleted.', 'warning');
    render(document.getElementById('productSearch').value, document.getElementById('categoryFilter').value);
  }

  return { render, openModal, save, delete: del };
})();

/* ===== INVOICE MODULE ===== */
const InvoiceModule = (() => {
  function render(filter = '', status = '') {
    let invoices = Store.get('invoices');
    const customers = Store.get('customers');
    if (filter) { const f = filter.toLowerCase(); invoices = invoices.filter(i => i.number.toLowerCase().includes(f) || (customers.find(c=>c.id===i.customerId)?.name||'').toLowerCase().includes(f)); }
    if (status) invoices = invoices.filter(i => i.status === status);
    invoices = [...invoices].sort((a,b) => b.date.localeCompare(a.date));
    const tbody = document.getElementById('invoicesTable');
    const empty = document.getElementById('invoicesEmpty');
    if (!invoices.length) { tbody.innerHTML = ''; empty.style.display = ''; return; }
    empty.style.display = 'none';
    tbody.innerHTML = invoices.map(inv => {
      const c = customers.find(c => c.id === inv.customerId);
      return `<tr>
        <td><strong>${escHtml(inv.number)}</strong></td>
        <td>${escHtml(c ? c.name : 'Unknown')}</td>
        <td>${escHtml(inv.date)}</td>
        <td>${escHtml(inv.dueDate)}</td>
        <td><strong>${fmt(invoiceTotal(inv))}</strong></td>
        <td>${statusBadge(inv.status)}</td>
        <td><div class="action-btns">
          <button class="action-btn" onclick="InvoiceModule.openModal(${inv.id})" title="Edit"><i class="fa-solid fa-pen"></i></button>
          <button class="action-btn danger" onclick="InvoiceModule.delete(${inv.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
        </div></td>
      </tr>`;
    }).join('');
  }

  function nextInvoiceNum() {
    const invoices = Store.get('invoices');
    if (!invoices.length) return 'INV-0001';
    const max = Math.max(...invoices.map(i => parseInt(i.number.replace('INV-','')) || 0));
    return 'INV-' + String(max + 1).padStart(4, '0');
  }

  function customerOptions(selectedId) {
    return Store.get('customers').map(c =>
      `<option value="${c.id}" ${c.id===selectedId?'selected':''}>${escHtml(c.name)} — ${escHtml(c.company)}</option>`
    ).join('');
  }

  function lineItemRow(it = {}, idx = 0) {
    const desc  = escHtml(it.description || '');
    const qty   = it.qty   || 1;
    const price = it.price || 0;
    const total = fmt(qty * price);
    return `<div class="line-item" data-idx="${idx}">
      <input class="li-desc"  placeholder="Description" value="${desc}" oninput="InvoiceModule.recalc()" />
      <input class="li-qty"   type="number" min="1" placeholder="Qty"   value="${qty}"   oninput="InvoiceModule.recalc()" />
      <input class="li-price" type="number" min="0" step="0.01" placeholder="Price" value="${price} " oninput="InvoiceModule.recalc()" />
      <span class="line-total">${total}</span>
      <button class="remove-line" onclick="InvoiceModule.removeLine(this)"><i class="fa-solid fa-xmark"></i></button>
    </div>`;
  }

  function formHTML(inv = {}) {
    const items = inv.items && inv.items.length ? inv.items : [{}];
    const today = new Date().toISOString().slice(0,10);
    const due30 = new Date(Date.now() + 30*864e5).toISOString().slice(0,10);
    return `<div class="form-grid">
      <div class="form-group"><label>Invoice #</label><input id="f-num" value="${escHtml(inv.number || nextInvoiceNum())}" readonly style="opacity:.6" /></div>
      <div class="form-group"><label>Status</label>
        <select id="f-status">
          ${['draft','pending','paid','overdue'].map(s=>`<option value="${s}" ${inv.status===s?'selected':''}>${s.charAt(0).toUpperCase()+s.slice(1)}</option>`).join('')}
        </select></div>
      <div class="form-group full"><label>Customer *</label>
        <select id="f-cust"><option value="">-- Select customer --</option>${customerOptions(inv.customerId)}</select></div>
      <div class="form-group"><label>Invoice Date</label><input id="f-date" type="date" value="${inv.date||today}" /></div>
      <div class="form-group"><label>Due Date</label><input id="f-due" type="date" value="${inv.dueDate||due30}" /></div>
    </div>
    <div style="margin:16px 0 8px;font-weight:600;font-size:12px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em">Line Items</div>
    <div class="line-items-container" id="lineItems">${items.map((it,i) => lineItemRow(it,i)).join('')}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
      <button class="btn btn-outline btn-sm" onclick="InvoiceModule.addLine()"><i class="fa-solid fa-plus"></i> Add Line</button>
      <div class="invoice-total-row">Total: <strong id="invTotal">${fmt(inv.items ? inv.items.reduce((s,it)=>s+it.qty*it.price,0) : 0)}</strong></div>
    </div>
    <div class="form-grid" style="margin-top:16px">
      <div class="form-group full"><label>Notes</label><textarea id="f-notes">${escHtml(inv.notes||'')}</textarea></div>
    </div>`;
  }

  function recalc() {
    const container = document.getElementById('lineItems');
    if (!container) return;
    let total = 0;
    container.querySelectorAll('.line-item').forEach(row => {
      const qty   = parseFloat(row.querySelector('.li-qty').value)   || 0;
      const price = parseFloat(row.querySelector('.li-price').value) || 0;
      const sub   = qty * price;
      row.querySelector('.line-total').textContent = fmt(sub);
      total += sub;
    });
    const el = document.getElementById('invTotal');
    if (el) el.textContent = fmt(total);
  }

  function addLine() {
    const container = document.getElementById('lineItems');
    const div = document.createElement('div');
    div.innerHTML = lineItemRow({}, container.children.length);
    container.appendChild(div.firstElementChild);
  }

  function removeLine(btn) {
    const container = document.getElementById('lineItems');
    if (container.children.length <= 1) { App.toast('At least one line item required.', 'warning'); return; }
    btn.closest('.line-item').remove();
    recalc();
  }

  function openModal(id) {
    const inv = id ? Store.get('invoices').find(x => x.id === id) : {};
    App.openModal(id ? 'Edit Invoice' : 'New Invoice', formHTML(inv), () => save(id));
  }

  function save(id) {
    const number     = document.getElementById('f-num').value.trim();
    const customerId = parseInt(document.getElementById('f-cust').value);
    const date       = document.getElementById('f-date').value;
    const dueDate    = document.getElementById('f-due').value;
    const status     = document.getElementById('f-status').value;
    const notes      = document.getElementById('f-notes').value.trim();
    if (!customerId) { App.toast('Please select a customer.', 'error'); return; }
    const items = [];
    document.querySelectorAll('#lineItems .line-item').forEach(row => {
      const desc  = row.querySelector('.li-desc').value.trim();
      const qty   = parseFloat(row.querySelector('.li-qty').value)   || 0;
      const price = parseFloat(row.querySelector('.li-price').value) || 0;
      if (desc) items.push({ description: desc, qty, price });
    });
    if (!items.length) { App.toast('Add at least one line item.', 'error'); return; }
    const invoices = Store.get('invoices');
    if (id) {
      const i = invoices.findIndex(x => x.id === id);
      invoices[i] = { ...invoices[i], number, customerId, date, dueDate, status, items, notes };
      App.toast('Invoice updated.');
    } else {
      invoices.push({ id: Store.nextId('invoices'), number, customerId, date, dueDate, status, items, notes });
      App.toast('Invoice created.');
    }
    Store.set('invoices', invoices);
    App.closeModal();
    render(document.getElementById('invoiceSearch').value, document.getElementById('invoiceStatusFilter').value);
  }

  function del(id) {
    if (!confirm('Delete this invoice?')) return;
    Store.set('invoices', Store.get('invoices').filter(i => i.id !== id));
    App.toast('Invoice deleted.', 'warning');
    render(document.getElementById('invoiceSearch').value, document.getElementById('invoiceStatusFilter').value);
  }

  return { render, openModal, save, delete: del, recalc, addLine, removeLine };
})();

/* ===== EMPLOYEE MODULE ===== */
const EmployeeModule = (() => {
  function getDepts() {
    return [...new Set(Store.get('employees').map(e => e.department))].sort();
  }

  function populateDeptFilter() {
    const sel = document.getElementById('deptFilter');
    const current = sel.value;
    sel.innerHTML = '<option value="">All Departments</option>' +
      getDepts().map(d => `<option value="${escHtml(d)}" ${d===current?'selected':''}>${escHtml(d)}</option>`).join('');
  }

  function render(filter = '', dept = '') {
    populateDeptFilter();
    let employees = Store.get('employees');
    if (filter) { const f = filter.toLowerCase(); employees = employees.filter(e => e.name.toLowerCase().includes(f) || e.role.toLowerCase().includes(f) || e.department.toLowerCase().includes(f)); }
    if (dept) employees = employees.filter(e => e.department === dept);
    const grid  = document.getElementById('employeesGrid');
    const empty = document.getElementById('employeesEmpty');
    if (!employees.length) { grid.innerHTML = ''; empty.style.display = ''; return; }
    empty.style.display = 'none';
    grid.innerHTML = employees.map(e => `<div class="employee-card">
      <div class="emp-avatar" style="background:${avatarColor(e.name)}">${initials(e.name)}</div>
      <div class="emp-name">${escHtml(e.name)}</div>
      <div class="emp-role">${escHtml(e.role)}</div>
      <div class="emp-dept">${escHtml(e.department)}</div>
      <div class="emp-info">
        <i class="fa-solid fa-envelope" style="width:14px;color:var(--primary)"></i> ${escHtml(e.email)}<br>
        <i class="fa-solid fa-phone"    style="width:14px;color:var(--primary)"></i> ${escHtml(e.phone)}<br>
        <i class="fa-solid fa-dollar-sign" style="width:14px;color:var(--primary)"></i> ${fmt(e.salary)}/yr<br>
        <i class="fa-solid fa-calendar" style="width:14px;color:var(--primary)"></i> Since ${escHtml(e.startDate)}
      </div>
      <div class="emp-actions">
        ${statusBadge(e.status)}
        <button class="action-btn" onclick="EmployeeModule.openModal(${e.id})" title="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="action-btn danger" onclick="EmployeeModule.delete(${e.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('');
  }

  function formHTML(e = {}) {
    return `<div class="form-grid">
      <div class="form-group"><label>Full Name *</label><input id="f-name" value="${escHtml(e.name||'')}" placeholder="Jane Smith" /></div>
      <div class="form-group"><label>Job Title *</label><input id="f-role" value="${escHtml(e.role||'')}" placeholder="Software Engineer" /></div>
      <div class="form-group"><label>Department *</label><input id="f-dept" value="${escHtml(e.department||'')}" placeholder="Engineering" list="dept-list" />
        <datalist id="dept-list">${getDepts().map(d=>`<option value="${escHtml(d)}">`).join('')}</datalist></div>
      <div class="form-group"><label>Status</label>
        <select id="f-status">
          <option value="active" ${e.status==='active'?'selected':''}>Active</option>
          <option value="inactive" ${e.status==='inactive'?'selected':''}>Inactive</option>
        </select></div>
      <div class="form-group"><label>Email *</label><input id="f-email" type="email" value="${escHtml(e.email||'')}" placeholder="jane@company.com" /></div>
      <div class="form-group"><label>Phone</label><input id="f-phone" value="${escHtml(e.phone||'')}" placeholder="555-1000" /></div>
      <div class="form-group"><label>Annual Salary ($)</label><input id="f-salary" type="number" min="0" value="${e.salary||''}" placeholder="75000" /></div>
      <div class="form-group"><label>Start Date</label><input id="f-start" type="date" value="${e.startDate||''}" /></div>
    </div>`;
  }

  function openModal(id) {
    const e = id ? Store.get('employees').find(x => x.id === id) : {};
    App.openModal(id ? 'Edit Employee' : 'Add Employee', formHTML(e), () => save(id));
  }

  function save(id) {
    const name       = document.getElementById('f-name').value.trim();
    const role       = document.getElementById('f-role').value.trim();
    const department = document.getElementById('f-dept').value.trim();
    const status     = document.getElementById('f-status').value;
    const email      = document.getElementById('f-email').value.trim();
    const phone      = document.getElementById('f-phone').value.trim();
    const salary     = parseFloat(document.getElementById('f-salary').value) || 0;
    const startDate  = document.getElementById('f-start').value;
    if (!name || !role || !department || !email) { App.toast('Fill in all required fields.', 'error'); return; }
    const employees = Store.get('employees');
    if (id) {
      const i = employees.findIndex(e => e.id === id);
      employees[i] = { ...employees[i], name, role, department, status, email, phone, salary, startDate };
      App.toast('Employee updated.');
    } else {
      employees.push({ id: Store.nextId('employees'), name, role, department, status, email, phone, salary, startDate });
      App.toast('Employee added.');
    }
    Store.set('employees', employees);
    App.closeModal();
    render(document.getElementById('employeeSearch').value, document.getElementById('deptFilter').value);
  }

  function del(id) {
    if (!confirm('Delete this employee?')) return;
    Store.set('employees', Store.get('employees').filter(e => e.id !== id));
    App.toast('Employee deleted.', 'warning');
    render(document.getElementById('employeeSearch').value, document.getElementById('deptFilter').value);
  }

  return { render, openModal, save, delete: del };
})();

/* ===== REPORTS MODULE ===== */
const ReportsModule = (() => {
  function render() {
    const invoices  = Store.get('invoices');
    const customers = Store.get('customers');
    const products  = Store.get('products');
    renderRevExp(invoices);
    renderTopProducts(invoices, products);
    renderCustomerAcq(customers);
    renderSalesByCategory(invoices, products);
  }

  function renderRevExp(invoices) {
    destroyChart('revExpChart');
    const months = last12Months();
    const revenue = months.map(m =>
      invoices.filter(i => i.status==='paid' && new Date(i.date).getMonth()===m.month && new Date(i.date).getFullYear()===m.year)
        .reduce((s,i) => s + invoiceTotal(i), 0)
    );
    const expenses = revenue.map(r => r * (0.45 + Math.sin(revenue.indexOf(r)) * 0.1));
    new Chart(document.getElementById('revExpChart'), {
      type: 'line',
      data: {
        labels: months.map(m => m.label),
        datasets: [
          { label:'Revenue', data: revenue, borderColor:'#4f46e5', backgroundColor:'rgba(79,70,229,.1)', fill:true, tension:.4, pointRadius:4 },
          { label:'Expenses', data: expenses, borderColor:'#ef4444', backgroundColor:'rgba(239,68,68,.08)', fill:true, tension:.4, pointRadius:4 }
        ]
      },
      options: { responsive:true, plugins:{ legend:{ position:'top' } }, scales:{ y:{ ticks:{ callback: v => '$'+v.toLocaleString() } } } }
    });
  }

  function renderTopProducts(invoices, products) {
    destroyChart('topProductsChart');
    const rev = {};
    invoices.forEach(inv => {
      inv.items.forEach(it => {
        const match = products.find(p => it.description.toLowerCase().includes(p.name.toLowerCase()));
        const key = match ? match.name : it.description.split(' ')[0];
        rev[key] = (rev[key] || 0) + it.qty * it.price;
      });
    });
    const sorted = Object.entries(rev).sort((a,b) => b[1]-a[1]).slice(0,5);
    new Chart(document.getElementById('topProductsChart'), {
      type: 'bar',
      data: {
        labels: sorted.map(e => e[0]),
        datasets: [{ label:'Revenue', data: sorted.map(e => e[1]), backgroundColor:['#4f46e5','#10b981','#f59e0b','#8b5cf6','#3b82f6'], borderRadius:6 }]
      },
      options: { indexAxis:'y', responsive:true, plugins:{ legend:{ display:false } }, scales:{ x:{ ticks:{ callback: v => '$'+v.toLocaleString() } } } }
    });
  }

  function renderCustomerAcq(customers) {
    destroyChart('customerAcqChart');
    const months = last12Months();
    const counts = months.map(m =>
      customers.filter(c => { const d = new Date(c.createdAt); return d.getMonth()===m.month && d.getFullYear()===m.year; }).length
    );
    new Chart(document.getElementById('customerAcqChart'), {
      type: 'line',
      data: {
        labels: months.map(m => m.label),
        datasets: [{ label:'New Customers', data: counts, borderColor:'#10b981', backgroundColor:'rgba(16,185,129,.15)', fill:true, tension:.4, pointRadius:4 }]
      },
      options: { responsive:true, plugins:{ legend:{ display:false } }, scales:{ y:{ ticks:{ stepSize:1 } } } }
    });
  }

  function renderSalesByCategory(invoices, products) {
    destroyChart('salesCategoryChart');
    const catRev = {};
    invoices.filter(i => i.status==='paid').forEach(inv => {
      inv.items.forEach(it => {
        const match = products.find(p => it.description.toLowerCase().includes(p.name.toLowerCase()));
        const cat = match ? match.category : 'Other';
        catRev[cat] = (catRev[cat] || 0) + it.qty * it.price;
      });
    });
    const entries = Object.entries(catRev).sort((a,b) => b[1]-a[1]);
    const colors  = ['#4f46e5','#10b981','#f59e0b','#8b5cf6','#3b82f6','#ef4444'];
    new Chart(document.getElementById('salesCategoryChart'), {
      type: 'bar',
      data: {
        labels: entries.map(e => e[0]),
        datasets: [{ label:'Revenue', data: entries.map(e => e[1]), backgroundColor: entries.map((_,i) => colors[i%colors.length]), borderRadius:6 }]
      },
      options: { responsive:true, plugins:{ legend:{ display:false } }, scales:{ y:{ ticks:{ callback: v => '$'+v.toLocaleString() } } } }
    });
  }

  return { render };
})();

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  seedData();

  // Nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => { e.preventDefault(); App.navigate(item.dataset.page); });
  });

  // Mobile sidebar
  document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  // Close modal on overlay click
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) App.closeModal();
  });

  // Search inputs
  document.getElementById('customerSearch').addEventListener('input', function() { CustomerModule.render(this.value); });
  document.getElementById('productSearch').addEventListener('input',  function() { ProductModule.render(this.value, document.getElementById('categoryFilter').value); });
  document.getElementById('categoryFilter').addEventListener('change',function() { ProductModule.render(document.getElementById('productSearch').value, this.value); });
  document.getElementById('invoiceSearch').addEventListener('input',  function() { InvoiceModule.render(this.value, document.getElementById('invoiceStatusFilter').value); });
  document.getElementById('invoiceStatusFilter').addEventListener('change', function() { InvoiceModule.render(document.getElementById('invoiceSearch').value, this.value); });
  document.getElementById('employeeSearch').addEventListener('input', function() { EmployeeModule.render(this.value, document.getElementById('deptFilter').value); });
  document.getElementById('deptFilter').addEventListener('change',   function() { EmployeeModule.render(document.getElementById('employeeSearch').value, this.value); });

  // Global search
  document.getElementById('globalSearch').addEventListener('input', function() {
    const v = this.value;
    const page = App.currentPage();
    if (page === 'customers') { document.getElementById('customerSearch').value = v; CustomerModule.render(v); }
    if (page === 'products')  { document.getElementById('productSearch').value  = v; ProductModule.render(v); }
    if (page === 'invoices')  { document.getElementById('invoiceSearch').value  = v; InvoiceModule.render(v); }
    if (page === 'employees') { document.getElementById('employeeSearch').value = v; EmployeeModule.render(v); }
  });

  App.navigate('dashboard');
});
