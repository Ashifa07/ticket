console.log("---Tiket Masuk Zoo---")
let pengunjung = [{nama: "Judy", umur: 4}, {nama: "joko", umur: 35}, {nama: "sela", umur: 65}, {nama: "zell", umur: 10}];


// Menentukan harga tiket normal
let hargaTiket = 50000;


for (let i = 0; i < pengunjung.length; i++) {


    let namaPengunjung = pengunjung[i].nama;

    let umur = pengunjung[i].umur;

    let pesan = "";


    if (umur < 5) { 
        pesan = "Free! Untuk balita."; //Free Balita
    } else if (umur <= 12) { 
        pesan = "Diskon 50%! Harga tiket: " , (hargaTiket / 2); // Anak-anak diskon 50%
    } else if (umur >= 60) { 
        pesan = "Diskon 30%! Harga tiket: " , (hargaTiket * 0.7); // Lansia diskon 30%
    } else { 
        pesan = "Harga normal: " , hargaTiket; // Dewasa bayar normal
    }

    // Menampilkan tiket ke console
    console.log("Nama Pengunjung :", namaPengunjung);  
    console.log("Umur            :", umur , " tahun");    
    console.log("Keterangan      :", pesan);        
}




