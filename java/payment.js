function updateHarga() {
  const hargaTeknologi = {
    komputer1: 10000000,
    komputer2: 20000000,
    komputer3: 15000000,
    komputer4: 9900000,
    laptop1: 20000000,
    laptop2: 15000000,
    laptop3: 10000000,
    laptop4: 9000000,
    laptop5: 11000000,
    keyboard1: 5000000,
    keyboard2: 6000000,
    keyboard3: 500000,
    keyboard4: 7000000,
    keyboard5: 2000000,
  };

  const teknologi = document.getElementById("teknologi").value;
  const nominal = document.getElementById("nominal");

  if (teknologi && hargaTeknologi[teknologi]) {
    nominal.value = "Rp " + hargaTeknologi[teknologi].toLocaleString("id-ID");
  } else {
    nominal.value = "";
  }
}

function validasiForm() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const email = document.getElementById("email").value.trim();
  const teknologi = document.getElementById("buku").value;
  const nominal = document.getElementById("nominal").value.trim();
  const pembayaran = document.getElementById("pembayaran").value;

  if (
    username === "" ||
    password === "" ||
    email === "" ||
    teknologi === "" ||
    nominal === "" ||
    pembayaran === ""
  ) {
    alert("Semua data wajib diisi!");
    return false;
  }

  return true;
}