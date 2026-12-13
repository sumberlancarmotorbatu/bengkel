# CSS Client

`style.css` adalah entry point yang tetap dipanggil oleh halaman HTML. File ini mengimpor stylesheet sesuai urutan cascade. `responsive.css` tetap dimuat setelah `style.css` seperti sebelumnya.

- `base.css`: fondasi, variabel, header/footer dan komponen global.
- `home.css`, `catalog.css`, `service.css`, `auth.css`: styling kelompok halaman.
- `cart.css`, `orders.css`, `product.css`: fitur keranjang, pesanan, dan detail produk.
- `shared-ui.css`, `utilities.css`: komponen dan utilitas bersama.
- `responsive-layout.css`, `responsive-pages.css`: breakpoint yang sebelumnya berada di stylesheet utama.

Urutan `@import` di `style.css` jangan diubah sembarangan karena dipertahankan sama dengan urutan aturan CSS sebelumnya.
