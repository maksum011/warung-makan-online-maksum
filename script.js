// Menunggu halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    // Ambil elemen form
    const form = document.getElementById("formPemesanan");

    // Saat form disubmit
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Cegah reload halaman

        // Ambil nilai dari input
        const nama = document.getElementById("nama").value;
        const makanan = document.getElementById("makanan").value;

        // Validasi sederhana
        if (nama.trim() === "") {
            alert("Nama tidak boleh kosong!");
            return;
        }

        // Tampilkan pesan sukses
        alert("🍽️ Terima kasih, " + nama + "!\nPesanan Anda untuk '" + makanan + "' sedang diproses.");

        // Reset form
        form.reset();
    });
});
