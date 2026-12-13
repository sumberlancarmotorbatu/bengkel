# CSS Admin

`admin.css` adalah entry point yang tetap dipanggil oleh halaman admin. File ini mengimpor bagian-bagian stylesheet admin dalam urutan cascade aslinya. `responsive.css` dan `stok.css` tetap dipanggil terpisah dari HTML, dengan urutan yang sama seperti sebelumnya.

- `base.css`: fondasi, variabel, layout dan navigasi admin.
- `dashboard.css`, `dashboard-widgets.css`: dashboard dan widget ringkasan.
- `data-forms.css`: tabel dan formulir bersama.
- `transactions.css`, `account.css`, `whatsapp.css`: fitur berdasarkan kelompok halaman.
- `utilities.css`, `navigation-profile.css`, `modals.css`: utilitas, navigasi/profil, dan dialog/modal.
- `responsive-layout.css`: breakpoint yang sebelumnya berada di stylesheet utama admin.

Urutan `@import` di `admin.css` dipertahankan untuk menghindari perubahan cascade.
