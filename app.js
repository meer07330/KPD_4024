// --- DATA PRODUK DEFAULT ---
// Ini hanya akan digunakan jika localStorage kosong
const defaultProdukList = [
    { 
        id: 1, 
        nama: "T-SHIRT LELAKI", 
        jenama: "GUCCI", 
        jenis: "Baju", 
        harga: 1500, 
        imej: "images/5.png",
        saiz: ["S", "M", "L", "XL"]
    },
    {
         id: 2, 
        nama: "KEMEJA LELAKI (Bercorak)", 
        jenama: "GUCCI", 
        jenis: "Baju", 
        harga: 2000, 
        imej: "images/2.png",
        saiz: ["S", "M", "L", "XL"]
    },
    { 
        id: 3, 
        nama: "BAJU LENGAN PANJANG", 
        jenama: "Gucci", 
        jenis: "Baju", 
        harga: 2500, 
        imej: "images/3.png",
        saiz: ["S", "M", "L", "XL"] 
    },
    { 
        id: 4, 
        nama: "SELUAR PANJANG (Bercorak Tengkorak)", 
        jenama: "Gucci", 
        jenis: "Seluar", 
        harga: 1200, 
        imej: "images/4.png",
        saiz: ["S", "M", "L", "XL" , "2XL"]
    },
    { 
        id: 5, 
        nama: "SELUAR TRACK JACQUARD", 
        jenama: "Gucci", 
        jenis: "Seluar", 
        harga: 1200, 
        imej: "images/1.png",
        saiz: ["S", "M", "L", "XL" , "2XL"]
    },
     { 
        id: 6, 
        nama: "JACKET BOMBER", 
        jenama: "Louis Vuitton", 
        jenis: "Baju", 
        harga: 1300, 
        imej: "images/6.png",
        saiz: ["S", "M", "L", "XL"] 
    },
     { 
        id: 7, 
        nama: "JACKET KULIT", 
        jenama: "Louis Vuitton", 
        jenis: "Baju", 
        harga: 2800, 
        imej: "images/7.png",
        saiz: ["S", "M", "L", "XL"] 
    },
     { 
        id: 8, 
        nama: "JACKET BERSULAM LOGO", 
        jenama: "Louis Vuitton", 
        jenis: "Baju", 
        harga: 3000, 
        imej: "images/8.png",
        saiz: ["S", "M", "L", "XL"] 
    },
     { 
        id: 9, 
        nama: "LOAFERS BERCORAK DADU", 
        jenama: "Bottega Veneta", 
        jenis: "Kasut", 
        harga: 1000, 
        imej: "images/13.png",
        saiz: ["40", "45", "50", "55" , "60"] 
    },
     { 
        id: 10, 
        nama: "LOAFERS BERKULIT ", 
        jenama: "Bottega Veneta", 
        jenis: "Kasut", 
        harga: 1000, 
        imej: "images/12.png",
        saiz: ["40", "45", "50", "55" , "60"]
    },
     { 
        id: 11, 
        nama: "BLAZER SET 1", 
        jenama: "Hubei Cezan", 
        jenis: "Baju , seluar , kasut", 
        harga: 10000, 
        imej: "images/9.png",
        saizbaju: ["S", "M", "L", "XL"],
        saizseluar: ["S", "M", "L", "XL" , "2XL"],
        saizkasut: ["40", "45", "50", "55" , "60"]
    },
     { 
        id: 12, 
        nama: "BLAZER SET 2", 
        jenama: "Hubei Cezan", 
        jenis: "Baju , seluar , kasut", 
        harga: 10000, 
        imej: "images/10.png",
        saizbaju: ["S", "M", "L", "XL"],
        saizseluar: ["S", "M", "L", "XL" , "2XL"],
        saizkasut: ["40", "45", "50", "55" , "60"]
    },
     { 
        id: 13, 
        nama: "BLAZER SET 3", 
        jenama: "Hubei Cezan", 
        jenis: "Baju , seluar , kasut", 
        harga: 10000, 
        imej: "images/11.png",
        saizbaju: ["S", "M", "L", "XL"],
        saizseluar: ["S", "M", "L", "XL" , "2XL"],
        saizkasut: ["40", "45", "50", "55" , "60"]
    }
];

// --- PEMBOLEHUBAH GLOBAL ---
let troli = [];
// Ini akan diisi dengan data dari localStorage atau default
let senaraiProduk = []; 

// --- FUNGSI 1: Muat Naik Produk (Dari localStorage) ---
function muatNaikProduk() {
    // Cuba dapatkan data dari localStorage
    const produkDariStorage = localStorage.getItem('produkMewah');
    
    if (produkDariStorage) {
        // Jika ada, guna data itu
        return JSON.parse(produkDariStorage);
    } else {
        // Jika tiada, guna data default dan simpan ke storage
        localStorage.setItem('produkMewah', JSON.stringify(defaultProdukList));
        return defaultProdukList;
    }
}

// --- FUNGSI 2: Paparkan Produk (Untuk Pelanggan & Admin) ---
function paparkanProduk() {
    senaraiProduk = muatNaikProduk();
    
    const containerProduk = document.getElementById("senarai-produk");
    const containerAdmin = document.getElementById("senarai-admin-produk");

    // === PAPARAN PEMBELI (index.html) ===
    if (containerProduk) {
        containerProduk.innerHTML = ""; 
        senaraiProduk.forEach(produk => {
            
            // --- KEMASKINI LOGIK PAPAR SAIZ ---
            let senaraiDropdownSaiz = ""; // HTML untuk semua dropdown
            
            // Semak jika ini produk biasa (ada 'saiz')
            if (produk.saiz && produk.saiz.length > 0) {
                let pilihanSaizHTML = '<option value="" disabled selected>Pilih Saiz</option>';
                produk.saiz.forEach(s => {
                    pilihanSaizHTML += `<option value="${s}">${s}</option>`;
                });
                senaraiDropdownSaiz = `<select class="saiz-select" id="saiz-produk-${produk.id}">${pilihanSaizHTML}</select>`;
            
            // Jika tidak, semak jika ini produk set (ada 'saizbaju', 'saizseluar', 'saizkasut')
            } else {
                if (produk.saizbaju && produk.saizbaju.length > 0) {
                    let pilihanHTML = '<option value="" disabled selected>Pilih Saiz Baju</option>';
                    produk.saizbaju.forEach(s => { pilihanHTML += `<option value="${s}">${s}</option>`; });
                    senaraiDropdownSaiz += `<select class="saiz-select" id="saizbaju-produk-${produk.id}">${pilihanHTML}</select>`;
                }
                if (produk.saizseluar && produk.saizseluar.length > 0) {
                    let pilihanHTML = '<option value="" disabled selected>Pilih Saiz Seluar</option>';
                    produk.saizseluar.forEach(s => { pilihanHTML += `<option value="${s}">${s}</option>`; });
                    senaraiDropdownSaiz += `<select class="saiz-select" id="saizseluar-produk-${produk.id}">${pilihanHTML}</select>`;
                }
                if (produk.saizkasut && produk.saizkasut.length > 0) {
                    let pilihanHTML = '<option value="" disabled selected>Pilih Saiz Kasut</option>';
                    produk.saizkasut.forEach(s => { pilihanHTML += `<option value="${s}">${s}</option>`; });
                    senaraiDropdownSaiz += `<select class="saiz-select" id="saizkasut-produk-${produk.id}">${pilihanHTML}</select>`;
                }
            }
            // --- TAMAT KEMASKINI ---

            containerProduk.innerHTML += `
                <div class="produk-kad">
                    <img src="${produk.imej}" alt="${produk.nama}">
                    <div class="produk-info">
                        <h3 class="nama-produk">${produk.nama}</h3>
                        <p class="jenama">${produk.jenama}</p>
                        <p class="harga">RM ${produk.harga.toFixed(2)}</p>
                        
                        ${senaraiDropdownSaiz}

                        <button class="btn-beli" onclick="tambahKeTroli(${produk.id})">
                            Tambah ke Troli
                        </button>
                    </div>
                </div>
            `;
        });
    }

    // === PAPARAN ADMIN (admin.html) ===
    if (containerAdmin) {
        containerAdmin.innerHTML = ""; 
        senaraiProduk.forEach(produk => {

            // --- KEMASKINI PAPARAN SAIZ ADMIN ---
            let saizAdminText = "";
            if (produk.saiz && produk.saiz.length > 0) {
                saizAdminText = `Saiz: ${produk.saiz.join(', ')}`;
            } else {
                if (produk.saizbaju && produk.saizbaju.length > 0) saizAdminText += `Baju: ${produk.saizbaju.join(', ')} | `;
                if (produk.saizseluar && produk.saizseluar.length > 0) saizAdminText += `Seluar: ${produk.saizseluar.join(', ')} | `;
                if (produk.saizkasut && produk.saizkasut.length > 0) saizAdminText += `Kasut: ${produk.saizkasut.join(', ')}`;
            }
            // --- TAMAT KEMASKINI ---

            containerAdmin.innerHTML += `
                <div class="produk-kad">
                    <img src="${produk.imej}" alt="${produk.nama}">
                    <div class="produk-info">
                        <h3 class="nama-produk">${produk.nama}</h3>
                        <p class="jenama">${produk.jenama} (${produk.jenis})</p>
                        <p class="jenama" style="font-size: 0.8rem;">${saizAdminText}</p>
                        <p class="harga">RM ${produk.harga.toFixed(2)}</p>
                        <button class="btn-padam-produk" onclick="padamProduk(${produk.id})">
                            Padam Produk
                        </button>
                    </div>
                </div>
            `;
        });
    }
}

// --- FUNGSI 3: Tambah ke Troli (Untuk Pembeli) ---
function tambahKeTroli(idProduk) {
    const produk = senaraiProduk.find(p => p.id === idProduk);
    if (!produk) return;

    let saizTerpilih = null; // Boleh jadi String (lama) atau Objek (baru)

    // --- KEMASKINI LOGIK BACA SAIZ ---
    // Semak jika ini produk biasa (ada 'saiz')
    if (produk.saiz && produk.saiz.length > 0) {
        const saizSelect = document.getElementById(`saiz-produk-${idProduk}`);
        saizTerpilih = saizSelect.value;
        if (!saizTerpilih) {
            alert("Sila pilih saiz produk terlebih dahulu.");
            saizSelect.focus();
            return;
        }
    
    // Jika tidak, ini produk set
    } else {
        saizTerpilih = {}; // Gunakan objek
        if (produk.saizbaju && produk.saizbaju.length > 0) {
            const saizSelect = document.getElementById(`saizbaju-produk-${idProduk}`);
            if (!saizSelect.value) { alert("Sila pilih saiz baju."); saizSelect.focus(); return; }
            saizTerpilih.baju = saizSelect.value;
        }
        if (produk.saizseluar && produk.saizseluar.length > 0) {
            const saizSelect = document.getElementById(`saizseluar-produk-${idProduk}`);
            if (!saizSelect.value) { alert("Sila pilih saiz seluar."); saizSelect.focus(); return; }
            saizTerpilih.seluar = saizSelect.value;
        }
        if (produk.saizkasut && produk.saizkasut.length > 0) {
            const saizSelect = document.getElementById(`saizkasut-produk-${idProduk}`);
            if (!saizSelect.value) { alert("Sila pilih saiz kasut."); saizSelect.focus(); return; }
            saizTerpilih.kasut = saizSelect.value;
        }
    }
    // --- TAMAT KEMASKINI ---

    troli.push({
        produk: produk,
        saiz: saizTerpilih, // Simpan string atau objek
        idUnikTroli: Date.now()
    }); 
    
    kemaskiniPaparanTroli();
    
    const troliIcon = document.getElementById('troli-beli-belah');
    troliIcon.style.transform = 'scale(1.02)';
    setTimeout(() => { troliIcon.style.transform = 'scale(1)'; }, 200);
}

// --- FUNGSI 4: Kemaskini Paparan Troli & Jumlah ---
function kemaskiniPaparanTroli() {
    const itemContainer = document.getElementById("troli-items");
    const jumlahContainer = document.getElementById("troli-jumlah");
    let jumlahHarga = 0;
    
    if (troli.length === 0) {
        itemContainer.innerHTML = "<p class='troli-kosong'>Troli anda kosong.</p>";
        jumlahContainer.innerText = "RM 0.00";
        return;
    }
    
    itemContainer.innerHTML = ""; 
    
    troli.forEach((item, index) => {
        
        // --- KEMASKINI LOGIK PAPAR SAIZ TROLLI ---
        let saizTroliText = "";
        // Semak jika item.saiz adalah string (produk lama)
        if (typeof item.saiz === 'string') {
            saizTroliText = item.saiz;
        // Semak jika item.saiz adalah objek (produk baru)
        } else if (typeof item.saiz === 'object' && item.saiz !== null) {
            const saizArray = [];
            if (item.saiz.baju) saizArray.push(`Baju: ${item.saiz.baju}`);
            if (item.saiz.seluar) saizArray.push(`Seluar: ${item.saiz.seluar}`);
            if (item.saiz.kasut) saizArray.push(`Kasut: ${item.saiz.kasut}`);
            saizTroliText = saizArray.join(', '); // Cth: "Baju: M, Seluar: 32"
        }
        // --- TAMAT KEMASKINI ---

        itemContainer.innerHTML += `
            <div class="troli-item">
                <div class="troli-item-info">
                    <span>${item.produk.nama} (${saizTroliText})</span>
                    <small>RM ${item.produk.harga.toFixed(2)}</small>
                </div>
                <button class="btn-padam" onclick="padamDariTroli(${index})">X</button>
            </div>
        `;
        jumlahHarga += item.produk.harga;
    });
    
    jumlahContainer.innerText = `RM ${jumlahHarga.toFixed(2)}`;
}


// --- FUNGSI 5: Padam Dari Troli (Permintaan 'padam' Pembeli) ---
function padamDariTroli(index) {
    troli.splice(index, 1); // Padam 1 item pada 'index' yang diberi
    kemaskiniPaparanTroli(); // Lukis semula troli
}

// --- FUNGSI 6: Padam Produk (Permintaan 'padam' Admin) ---
function padamProduk(idProduk) {
    if (confirm("Anda pasti mahu padam produk ini dari inventori?")) {
        let produkSemasa = muatNaikProduk();
        // Cipta senarai baru TANPA produk yang hendak dipadam
        let produkBaru = produkSemasa.filter(p => p.id !== idProduk);
        
        // Simpan senarai baru ke localStorage
        localStorage.setItem('produkMewah', JSON.stringify(produkBaru));
        
        // Muat semula paparan produk admin
        paparkanProduk();
    }
}

// --- FUNGSI 7: Handle Borang Tambah Produk (Permintaan 'tambah' Admin) ---
function handleTambahProduk(event) {
    event.preventDefault(); 

    // Ambil nilai dari borang
    const nama = document.getElementById('nama-produk').value;
    const jenama = document.getElementById('jenama-produk').value;
    const jenis = document.getElementById('jenis-produk').value;
    const harga = parseFloat(document.getElementById('harga-produk').value);
    let imej = document.getElementById('imej-produk').value;

    // --- KEMASKINI LOGIK SAIZ ---
    // Baca semua jenis saiz
    const saizInput = document.getElementById('saiz-produk').value;
    const saizBajuInput = document.getElementById('saiz-baju').value;
    const saizSeluarInput = document.getElementById('saiz-seluar').value;
    const saizKasutInput = document.getElementById('saiz-kasut').value;

    // Tukar string kepada array (hanya jika ada nilai)
    const saizArray = saizInput ? saizInput.split(',').map(s => s.trim()) : [];
    const saizBajuArray = saizBajuInput ? saizBajuInput.split(',').map(s => s.trim()) : [];
    const saizSeluarArray = saizSeluarInput ? saizSeluarInput.split(',').map(s => s.trim()) : [];
    const saizKasutArray = saizKasutInput ? saizKasutInput.split(',').map(s => s.trim()) : [];
    // --- TAMAT KEMASKINI ---

    if (imej.trim() === "") {
        imej = `https://via.placeholder.com/400x300.png?text=${nama.replace(' ', '+')}`;
    }

    // Cipta objek produk baru
    const produkBaru = {
        id: Date.now(),
        nama: nama,
        jenama: jenama,
        jenis: jenis,
        harga: harga,
        imej: imej,
        saiz: saizArray, // Simpan saiz biasa
        saizbaju: saizBajuArray, // Simpan saiz baju
        saizseluar: saizSeluarArray, // Simpan saiz seluar
        saizkasut: saizKasutArray // Simpan saiz kasut
    };

    let produkSemasa = muatNaikProduk();
    produkSemasa.push(produkBaru);
    localStorage.setItem('produkMewah', JSON.stringify(produkSemasa));

    document.getElementById('borang-tambah-produk').reset();
    paparkanProduk();
    alert("Produk baru berjaya ditambah!");
}

// --- FUNGSI 8: Buka Modal Bayaran ---
function bukaModalBayaran() {
    if (troli.length === 0) {
        alert("Troli anda kosong. Sila tambah produk sebelum bayar.");
        return; 
    }
    
    let jumlahHarga = 0;
    // 'item' kini adalah {produk, saiz}
    troli.forEach(item => {
        jumlahHarga += item.produk.harga; // Pastikan ambil harga dari 'item.produk'
    });

    document.getElementById('modal-jumlah-bayaran').innerText = `RM ${jumlahHarga.toFixed(2)}`;
    document.getElementById('modal-bayaran').style.display = 'flex';
}

// --- FUNGSI 9: Tutup Modal Bayaran ---
function tutupModal() {
    document.getElementById('modal-bayaran').style.display = 'none';
}

// --- FUNGSI 10: Proses Bayaran (Simulasi) ---
function prosesBayaran(event) {
    event.preventDefault(); // Halang borang dari refresh halaman

    const nama = document.getElementById('nama-penuh').value;
    
    // 1. Tutup modal
    tutupModal();
    
    // 2. Tunjuk mesej berjaya (simulasi)
    alert(`Terima kasih, ${nama}!\nPembayaran anda telah berjaya diproses.\nProduk anda akan dihantar segera.`);
    
    // 3. Kosongkan array troli
    troli = [];
    
    // 4. Kemaskini paparan troli (jadi kosong)
    kemaskiniPaparanTroli();

    // 5. Reset borang modal (untuk kegunaan seterusnya)
    document.getElementById('borang-bayaran').reset();
}

// --- PENDAFTARAN ACARA (EVENT LISTENERS) ---
        
document.addEventListener("DOMContentLoaded", () => {
    // Panggil fungsi utama untuk paparkan produk
    paparkanProduk(); 

    // Pasang 'listener' untuk borang admin HANYA jika ia wujud (di admin.html)
    const borangAdmin = document.getElementById('borang-tambah-produk');
    if (borangAdmin) {
        borangAdmin.addEventListener('submit', handleTambahProduk);
    }
    
    // Pasang 'listener' untuk borang bayaran HANYA jika ia wujud (di index.html)
    const borangBayaran = document.getElementById('borang-bayaran');
    if (borangBayaran) {
        borangBayaran.addEventListener('submit', prosesBayaran);
    }
    function prosesBayaran(event) {
    event.preventDefault(); // Halang borang dari refresh halaman

    // Ambil data lama
    const nama = document.getElementById('nama-penuh').value;
    
    // --- KOD BARU: Ambil data dari medan baru ---
    const tarikh = document.getElementById('tarikh-hantar').value;
    const kaedahBayaran = document.getElementById('jenis-pembelian').value;
    // --- TAMAT KOD BARU ---

    
    // 1. Tutup modal
    tutupModal();
    
    // 2. Tunjuk mesej berjaya (simulasi)
    // --- MESEJ ALERT DIKEMASKINI ---
    alert(
`Terima kasih, ${nama}!

Pembayaran anda melalui ${kaedahBayaran} telah berjaya diproses.
Produk anda akan dihantar pada ${tarikh}.`
    );
    // --- TAMAT KEMASKINI ALERT ---
    
    // 3. Kosongkan array troli
    troli = [];
    
    // 4. Kemaskini paparan troli (jadi kosong)
    kemaskiniPaparanTroli();

    // 5. Reset borang modal (untuk kegunaan seterusnya)
    document.getElementById('borang-bayaran').reset();
}
});