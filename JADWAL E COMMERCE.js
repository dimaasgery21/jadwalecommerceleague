<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Futuristic E-Commerce Schedule - Secure (Fixed)</title>
    <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg-color: #050914;
            --panel-bg: rgba(16, 24, 43, 0.6);
            --panel-border: rgba(0, 240, 255, 0.2);
            --text-main: #e2e8f0;
            --text-muted: #94a3b8;
            
            /* Warna Anggota Tim (Neon) */
            --color-geri: #00f0ff;
            --color-toni: #ff007f;
            --color-haris: #00ff66;
            --color-rifky: #ffbb00;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
            font-family: 'Rajdhani', sans-serif;
            background-color: var(--bg-color);
            background-image: 
                radial-gradient(circle at 15% 50%, rgba(0, 240, 255, 0.05), transparent 25%),
                radial-gradient(circle at 85% 30%, rgba(255, 0, 127, 0.05), transparent 25%);
            color: var(--text-main);
            min-height: 100vh;
            padding: 2rem;
            transition: all 0.3s ease;
        }

        /* Layar saat mode edit aktif */
        body.edit-mode-active { box-shadow: inset 0 0 20px rgba(255, 187, 0, 0.2); }

        .glass-panel {
            background: var(--panel-bg);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid var(--panel-border);
            border-radius: 16px;
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }

        header { text-align: center; margin-bottom: 1.5rem; }
        
        h1 {
            font-size: 2.5rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: #fff;
            text-shadow: 0 0 10px rgba(0, 240, 255, 0.5), 0 0 20px rgba(0, 240, 255, 0.3);
            margin-bottom: 0.5rem;
        }

        .subtitle { color: var(--text-muted); font-size: 1.2rem; letter-spacing: 1px; }

        /* Control Panel */
        .controls { display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem; }

        .btn {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--text-muted);
            color: var(--text-main);
            padding: 0.5rem 1.5rem;
            border-radius: 8px;
            cursor: pointer;
            font-family: 'Rajdhani', sans-serif;
            font-size: 1rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: all 0.3s ease;
        }

        .btn:hover { background: rgba(255, 255, 255, 0.1); }
        
        .btn-edit.active {
            border-color: var(--color-rifky);
            color: var(--color-rifky);
            background: rgba(255, 187, 0, 0.1);
            box-shadow: 0 0 15px rgba(255, 187, 0, 0.4);
        }

        .btn-reset { border-color: var(--color-toni); color: var(--color-toni); }
        .btn-reset:hover { background: rgba(255, 0, 127, 0.1); box-shadow: 0 0 15px rgba(255, 0, 127, 0.4); }

        /* Team Roster */
        .team-roster { display: flex; justify-content: center; gap: 1.5rem; margin-bottom: 2rem; flex-wrap: wrap; }
        .team-member { padding: 0.5rem 1.5rem; border-radius: 30px; font-weight: 600; font-size: 1.1rem; letter-spacing: 1px; display: flex; flex-direction: column; align-items: center; border: 1px solid transparent; }
        .team-member span { font-size: 0.8rem; opacity: 0.8; font-weight: 500; }
        .team-member.geri { color: var(--color-geri); border-color: var(--color-geri); background: rgba(0, 240, 255, 0.1); box-shadow: 0 0 10px rgba(0,240,255,0.2); }
        .team-member.toni { color: var(--color-toni); border-color: var(--color-toni); background: rgba(255, 0, 127, 0.1); box-shadow: 0 0 10px rgba(255,0,127,0.2); }
        .team-member.haris { color: var(--color-haris); border-color: var(--color-haris); background: rgba(0, 255, 102, 0.1); box-shadow: 0 0 10px rgba(0,255,102,0.2); }
        .team-member.rifky { color: var(--color-rifky); border-color: var(--color-rifky); background: rgba(255, 187, 0, 0.1); box-shadow: 0 0 10px rgba(255,187,0,0.2); }

        /* Calendar Grid */
        .calendar-container { padding: 1.5rem; }
        .days-header { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-weight: 700; color: var(--text-muted); margin-bottom: 1rem; font-size: 1.1rem; text-transform: uppercase; letter-spacing: 1px; }
        .days-header div { padding: 0.5rem; border-bottom: 1px solid var(--panel-border); }
        .calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; }
        .day-cell { background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 8px; min-height: 140px; padding: 0.5rem; transition: all 0.3s ease; }
        .day-cell:hover { border-color: rgba(0, 240, 255, 0.4); background: rgba(255, 255, 255, 0.05); }
        .day-cell.empty { background: transparent; border: none; }
        .date-number { font-size: 1.2rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.5rem; display: inline-block; }
        .day-cell.today .date-number { color: #000; background: var(--color-geri); padding: 2px 8px; border-radius: 4px; box-shadow: 0 0 10px var(--color-geri); }

        /* Shift Data */
        .shift { font-size: 0.8rem; font-weight: 600; padding: 3px 6px; border-radius: 4px; margin-bottom: 3px; display: flex; justify-content: space-between; align-items: center; border-left: 3px solid transparent; transition: all 0.2s ease; }
        
        .shift-geri.masuk { background: rgba(0, 240, 255, 0.15); color: var(--color-geri); border-left-color: var(--color-geri); }
        .shift-toni.masuk { background: rgba(255, 0, 127, 0.15); color: var(--color-toni); border-left-color: var(--color-toni); }
        .shift-haris.masuk { background: rgba(0, 255, 102, 0.15); color: var(--color-haris); border-left-color: var(--color-haris); }
        .shift-rifky.masuk { background: rgba(255, 187, 0, 0.15); color: var(--color-rifky); border-left-color: var(--color-rifky); }

        .shift.libur { background: rgba(255, 255, 255, 0.03); color: rgba(255, 255, 255, 0.3); border-left-color: rgba(255, 255, 255, 0.2); }

        .member-info { display: flex; flex-direction: column; }
        .member-name { font-weight: 700; text-transform: uppercase; }
        .member-jobdesk { font-size: 0.65rem; opacity: 0.8; }
        .status-badge { font-size: 0.7rem; padding: 1px 4px; border-radius: 3px; letter-spacing: 0.5px; }

        /* Efek klik saat edit */
        body.edit-mode-active .shift { cursor: pointer; }
        body.edit-mode-active .shift:hover { transform: scale(1.02); filter: brightness(1.3); outline: 1px dashed var(--color-rifky); }

        /* POPUP PASSWORD (MODAL) */
        .modal-overlay {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(5, 9, 20, 0.85); backdrop-filter: blur(8px);
            display: flex; align-items: center; justify-content: center;
            z-index: 1000; opacity: 0; transition: opacity 0.3s ease;
        }
        .modal-overlay.active { opacity: 1; }
        
        .modal-content {
            padding: 2.5rem 2rem; text-align: center; max-width: 380px; width: 90%;
            border-color: var(--color-geri);
            box-shadow: 0 0 30px rgba(0, 240, 255, 0.2);
            position: relative;
        }
        .modal-content h2 { font-size: 1.5rem; color: var(--color-geri); margin-bottom: 0.5rem; }
        .modal-content p { color: var(--text-muted); margin-bottom: 1.5rem; font-size: 0.95rem; }
        
        .modal-input {
            width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--panel-border);
            background: rgba(0,0,0,0.5); color: #fff; font-family: 'Rajdhani', sans-serif;
            font-size: 1.5rem; text-align: center; outline: none; letter-spacing: 8px;
        }
        .modal-input:focus { border-color: var(--color-geri); box-shadow: 0 0 10px rgba(0, 240, 255, 0.3); }
        
        #pin-error { color: var(--color-toni); font-size: 0.85rem; margin-top: 8px; font-weight: 600; display: none; text-shadow: 0 0 5px var(--color-toni); }
        
        .modal-actions { display: flex; justify-content: center; gap: 1rem; margin-top: 2rem; }
        .btn-cancel { border-color: var(--text-muted); color: var(--text-muted); }
        .btn-submit { border-color: var(--color-geri); color: #000; background: var(--color-geri); }
        .btn-submit:hover { background: #fff; box-shadow: 0 0 15px rgba(0, 240, 255, 0.6); }

        @media (max-width: 1024px) {
            .calendar-grid, .days-header { grid-template-columns: repeat(2, 1fr); }
            .days-header { display: none; }
            .day-cell { min-height: auto; }
            .date-number::after { content: ' - ' attr(data-day); } 
        }
    </style>
</head>
<body>

    <header>
        <h1 id="dashboard-title">JADWAL OPERASIONAL // E-COMMERCE</h1>
        <div class="subtitle" id="dashboard-subtitle">Bulan: Menunggu Data...</div>
    </header>

    <div class="controls">
        <button class="btn btn-edit" id="btn-edit" onclick="toggleEditMode()">Mode Edit: OFF</button>
        <button class="btn btn-reset" onclick="requestReset()">Reset Jadwal</button>
    </div>

    <div class="team-roster">
        <div class="team-member geri"><div>● GERI</div><span>( ADMIN )</span></div>
        <div class="team-member toni"><div>● TONI</div><span>( ADMIN )</span></div>
        <div class="team-member haris"><div>● HARIS</div><span>( PACKER )</span></div>
        <div class="team-member rifky"><div>● RIFKY</div><span>( PACKER )</span></div>
    </div>

    <div class="glass-panel calendar-container">
        <div class="days-header">
            <div>Minggu</div><div>Senin</div><div>Selasa</div><div>Rabu</div>
            <div>Kamis</div><div>Jumat</div><div>Sabtu</div>
        </div>
        <div class="calendar-grid" id="calendar-grid">
            <!-- JavaScript memuat jadwal di sini -->
        </div>
    </div>

    <!-- MODAL KEAMANAN PASSWORD -->
    <div id="password-modal" class="modal-overlay" style="display: none;">
        <div class="glass-panel modal-content">
            <h2>OTORISASI ADMIN</h2>
            <p>Masukkan PIN untuk mengakses mode pengaturan jadwal.</p>
            <input type="password" id="admin-pin" placeholder="****" class="modal-input" maxlength="8">
            <div id="pin-error">PIN Akses Salah!</div>
            <div class="modal-actions">
                <button class="btn btn-cancel" onclick="closeModal()">Batal</button>
                <button class="btn btn-submit" onclick="verifyPin()">Akses</button>
            </div>
        </div>
    </div>

    <script>
        // =====================================================================
        // PENGATURAN PIN / PASSWORD ADMIN
        // =====================================================================
        const ADMIN_PIN = "JADWAL";  // GANTI ANGKA INI UNTUK MERUBAH PASSWORD

        
        // =====================================================================
        // BAGIAN SISTEM & LOGIKA
        // =====================================================================
        let JADWAL_DATA = { bulan: "Agustus", tahun: 2026, jadwal_harian: {} };
        let isEditMode = false;
        let pendingAction = null; // Menyimpan tindakan apa yang akan dilakukan

        // 1. Fungsi Membuat Pola Jadwal Default
        function generateDefaultSchedule() {
            let defaultData = {};
            for (let i = 1; i <= 31; i++) {
                let hari = new Date(JADWAL_DATA.tahun, 7, i).getDay(); 
                let statusGeri = (hari === 1) ? "Libur" : "Masuk";
                let statusToni = (hari === 2) ? "Libur" : "Masuk";
                let statusHaris = (hari === 3) ? "Libur" : "Masuk";
                let statusRifky = (hari === 4) ? "Libur" : "Masuk";
                defaultData[i] = [
                    { nama: "Geri", jobdesk: "Admin", status: statusGeri },
                    { nama: "Toni", jobdesk: "Admin", status: statusToni },
                    { nama: "Haris", jobdesk: "Packer", status: statusHaris },
                    { nama: "Rifky", jobdesk: "Packer", status: statusRifky }
                ];
            }
            return defaultData;
        }

        // 2. Fungsi Load/Save Storage
        function loadData() {
            const savedData = localStorage.getItem('jadwalEcommerceData');
            if (savedData) JADWAL_DATA.jadwal_harian = JSON.parse(savedData);
            else JADWAL_DATA.jadwal_harian = generateDefaultSchedule();
        }
        function saveData() {
            localStorage.setItem('jadwalEcommerceData', JSON.stringify(JADWAL_DATA.jadwal_harian));
        }

        // =====================================================================
        // SISTEM MODAL PASSWORD
        // =====================================================================
        function openModal(action) {
            pendingAction = action;
            const modal = document.getElementById('password-modal');
            const pinInput = document.getElementById('admin-pin');
            
            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('active'), 10);
            
            pinInput.value = '';
            document.getElementById('pin-error').style.display = 'none';
            pinInput.focus();
        }

        function closeModal() {
            const modal = document.getElementById('password-modal');
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
                pendingAction = null; // Dikosongkan SETELAH animasi selesai
            }, 300);
        }

        function verifyPin() {
            const pin = document.getElementById('admin-pin').value;
            
            // Verifikasi PIN
            if(pin === ADMIN_PIN) {
                // Simpan perintah yang dipilih sebelum modal ditutup (BUG FIXED)
                const actionToExecute = pendingAction; 
                
                closeModal();
                
                // Eksekusi perintah yang sudah disimpan tadi
                if(actionToExecute === 'edit') executeToggleEditMode();
                if(actionToExecute === 'reset') executeReset();
                
            } else {
                document.getElementById('pin-error').style.display = 'block';
            }
        }

        // Memungkinkan tekan 'Enter' di keyboard untuk submit PIN
        document.getElementById('admin-pin').addEventListener('keypress', function (e) {
            if (e.key === 'Enter') verifyPin();
        });

        // =====================================================================
        // INTERAKSI TOMBOL
        // =====================================================================
        function toggleEditMode() {
            if (!isEditMode) {
                openModal('edit'); // Minta PIN untuk MENYALAKAN mode edit
            } else {
                executeToggleEditMode(); // Mematikan mode edit bebas tanpa PIN
            }
        }

        function executeToggleEditMode() {
            isEditMode = !isEditMode;
            const btn = document.getElementById('btn-edit');
            if (isEditMode) {
                document.body.classList.add('edit-mode-active');
                btn.classList.add('active');
                btn.innerText = "Mode Edit: ON";
            } else {
                document.body.classList.remove('edit-mode-active');
                btn.classList.remove('active');
                btn.innerText = "Mode Edit: OFF";
            }
        }

        function requestReset() {
            openModal('reset'); // Minta PIN untuk Mereset Jadwal
        }

        function executeReset() {
            // Tunggu modal tertutup sepenuhnya sebelum memunculkan alert
            setTimeout(() => {
                const confirmReset = confirm("TINDAKAN PERMANEN: Apakah Anda yakin ingin mereset jadwal kembali ke pengaturan pola awal? Semua hasil edit akan hilang.");
                if (confirmReset) {
                    localStorage.removeItem('jadwalEcommerceData'); 
                    loadData(); 
                    renderCalendar(); 
                    if(isEditMode) executeToggleEditMode(); // Matikan mode edit setelah reset
                }
            }, 350); 
        }

        // =====================================================================
        // RENDER KALENDER
        // =====================================================================
        function renderCalendar() {
            const grid = document.getElementById('calendar-grid');
            const subtitle = document.getElementById('dashboard-subtitle');
            
            const namaBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
            const monthIndex = namaBulan.indexOf(JADWAL_DATA.bulan);

            subtitle.innerText = `PERIODE: ${JADWAL_DATA.bulan.toUpperCase()} ${JADWAL_DATA.tahun}`;

            const daysInMonth = new Date(JADWAL_DATA.tahun, monthIndex + 1, 0).getDate();
            const firstDay = new Date(JADWAL_DATA.tahun, monthIndex, 1).getDay();

            grid.innerHTML = '';
            const namaHariArr = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

            for (let i = 0; i < firstDay; i++) {
                const emptyCell = document.createElement('div');
                emptyCell.className = 'day-cell empty';
                grid.appendChild(emptyCell);
            }

            for (let day = 1; day <= daysInMonth; day++) {
                const currentDayIndex = new Date(JADWAL_DATA.tahun, monthIndex, day).getDay();
                const dayName = namaHariArr[currentDayIndex];

                const cell = document.createElement('div');
                cell.className = 'day-cell';
                
                const dateNum = document.createElement('span');
                dateNum.className = 'date-number';
                dateNum.setAttribute('data-day', dayName);
                dateNum.innerText = day;
                
                const today = new Date();
                if (day === today.getDate() && monthIndex === today.getMonth() && JADWAL_DATA.tahun === today.getFullYear()) {
                    cell.classList.add('today');
                }
                cell.appendChild(dateNum);

                if (JADWAL_DATA.jadwal_harian[day]) {
                    JADWAL_DATA.jadwal_harian[day].forEach((tugas, index) => {
                        const shiftDiv = document.createElement('div');
                        
                        const kelasWarna = `shift-${tugas.nama.toLowerCase()}`;
                        const kelasStatus = tugas.status.toLowerCase(); 
                        
                        shiftDiv.className = `shift ${kelasWarna} ${kelasStatus}`;
                        shiftDiv.innerHTML = `
                            <div class="member-info">
                                <span class="member-name">${tugas.nama}</span>
                                <span class="member-jobdesk">${tugas.jobdesk}</span>
                            </div>
                            <span class="status-badge">${tugas.status.toUpperCase()}</span>
                        `;

                        // EVENT LISTENER: Edit Jadwal (Hanya jika Mode Edit ON)
                        shiftDiv.onclick = function() {
                            if (!isEditMode) return; 
                            tugas.status = (tugas.status === "Masuk") ? "Libur" : "Masuk";
                            saveData();
                            renderCalendar();
                        };
                        cell.appendChild(shiftDiv);
                    });
                }
                grid.appendChild(cell);
            }
        }

        // Jalankan saat pertama kali dibuka
        document.addEventListener('DOMContentLoaded', () => {
            loadData();
            renderCalendar();
        });
    </script>
</body>
</html>
