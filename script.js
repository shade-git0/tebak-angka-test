let jumlahCoba = 0
let angkaRandom = Math.floor(Math.random() * 10) + 1

function cekAngka() {
  let tebakan = document.getElementById("angka").value.trim()
  let tebakanNum = Number(tebakan)
  if (tebakan === "") {
    document.getElementById("hasil").innerHTML = "Hasil: input harus diisi!"
  return;
  }else if(tebakanNum === angkaRandom){
  document.getElementById("hasil").innerHTML = "Hasil: kamu menang!"
  return;
  } else if (tebakanNum < angkaRandom){
  document.getElementById("hasil"). innerHTML = "Hasil: terlalu kecil!"
  jumlahCoba++
  } else if (tebakanNum > angkaRandom) {
  document.getElementById("hasil").innerHTML = "Hasil: terlalu besar!"
  jumlahCoba++
  } if (tebakanNum < 1 || tebakanNum > 10) {

  document.getElementById("hasil").innerHTML =
    "Hasil: masukkan angka 1-10!"

  return;
  } if (jumlahCoba >= 4) {
    alert("game over")
    document.getElementById("hasil").innerHTML = "Hasil: kamu kalah!"
  return;
  }
document.getElementById("percobaan").innerHTML = "Percobaan: " + jumlahCoba
}

document.getElementById("cek").addEventListener("click", cekAngka)

function resetAngka() {
  let tebakan = document.getElementById("angka").value.trim()
  let tebakanNum = Number(tebakan)
  jumlahCoba = 0
  angkaRandom = Math.floor(Math.random() * 10) + 1
  document.getElementById("angka").value = ""
  document.getElementById("hasil").innerHTML = "Hasil:"
  document.getElementById("percobaan").innerHTML = "Percobaan: 0"
  document.getElementById("hasil").innerHTML = "Hasil: berhasil di reset!"
}

document.getElementById("reset").addEventListener("click", resetAngka)