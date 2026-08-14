# Ada 3 Jenis For Loop

Berikut ringkasan singkat kapan harus pakai masing-masing for:

1. for Standar (Menggunakan Indeks Angka)
Cocok saat kamu butuh kontrol penuh terhadap posisi indeks (misal: lompat 2 langkah, atau jalan mundur).

    ```javascript
    for (let i = 0; i < str.length; i++) {
        // i bernilai Angka: 0, 1, 2...
    }
    ```

2. for...of (Untuk Isi / Elemen)
Pilihan paling pas untuk String dan Array jika kamu cuma mau ambil isinya satu per satu tanpa pusing mikirin indeks.

    ```javascript
    for (let char of str) {
        // char bernilai Karakter: 'a', 'b', 'c'...
    }
    ```

3. for...in (Untuk Key / Property Objek)
Khusus dipakai untuk Object (Key-Value), bukan untuk String atau Array.

    ```javascript
    const user = { nama: "Budi", umur: 20 };

    for (let key in user) {
        // key bernilai String: 'nama', 'umur'
        console.log(key, user[key]);
    }
    ```



# Analisis & Review Kode JavaScript 'arrayMethods.js'

Dokumen ini berisi rangkuman, penilaian, saran, serta versi perbaikan dari kode JavaScript yang telah kamu buat.

---

## 1. Kode Asli

Berikut adalah kode awal yang kamu tulis:

```javascript
function doubleArray(arr) {
    return arr.map(e => {
        return e * 2
    })
}

function filterEven(arr){
    let x = []
    let i = 0
    for (e of arr) {
        if (e % 2 == 0){
            x[i] = e
            i++
        }
    }
    return x
}

function sumArray(arr){
    let x = arr.reduce((a,b) => {
        return a + b
    }, 0)
    return x
}

console.log(doubleArray([1,2,3,4,5]))
console.log(filterEven([1,2,3,4,5]))
console.log(sumArray([1,2,3,4,5]))
```

---

## 2. Penilaian & Skor

* **Fungsionalitas (10/10):** Kode berjalan 100% benar dan menghasilkan output yang sesuai dengan ekspektasi.
* **Penggunaan Array Methods (8/10):** Sangat baik karena sudah memanfaatkan `.map()` dan `.reduce()`.
* **Keamanan Kode / Scope (6/10):** Ada potensi bug pada loop `for (e of arr)` karena variabel `e` tidak dideklarasikan dengan `let` atau `const`.
* **Keterbacaan & Gaya Kode (7/10):** Kode cukup mudah dipahami, tetapi beberapa bagian bisa dibuat jauh lebih ringkas dan modern (ES6+).

---

## 3. Rangkuman & Catatan Perbaikan

### A. Fungsi `doubleArray(arr)`
* **Status:** Sudah Baik.
* **Saran:** Fungsi arrow `e => { return e * 2 }` bisa disederhanakan menggunakan *implicit return* tanpa perlu kurung kurawal `{}` dan kata kunci `return`.

### B. Fungsi `filterEven(arr)`
* **Status:** Perlu Perhatian.
* **Isu Utama (Global Variable Leakage):**
   * Penulisan `for (e of arr)` membuat variabel `e` menjadi variabel global secara tidak sengaja karena tidak memakai `let` atau `const`.
* **Penggunaan Manual Indexing:**
   * Penggunaan `x[i] = e` dan variabel manual `i++` adalah pendekatan cara lama. Di JavaScript modern, kita bisa menggunakan `.push()` atau lebih baik lagi menggunakan method bawaan **`.filter()`**.

### C. Fungsi `sumArray(arr)`
* **Status:** Sudah Baik.
* **Saran:**
   * Penggunaan `.reduce()` sudah sangat tepat!
   * Penampungan variabel sementara `let x = ...` lalu `return x` sebenarnya tidak diperlukan, bisa langsung direturn.

---

## 4. Solusi & Perbaikan Kode

### Versi 1: Perbaikan Minimalis (Mempertahankan Struktur Asli)

Versi ini memperbaiki bug variabel bocor dan menggunakan method `.filter()` tanpa mengubah gaya `function declaration`:

```javascript
function doubleArray(arr) {
    return arr.map(e => e * 2);
}

function filterEven(arr) {
    // Menggunakan .filter() bawaan JavaScript & Strict Equality (===)
    return arr.filter(e => e % 2 === 0);
}

function sumArray(arr) {
    return arr.reduce((a, b) => a + b, 0);
}

// Uji Coba
console.log(doubleArray([1, 2, 3, 4, 5])); // [2, 4, 6, 8, 10]
console.log(filterEven([1, 2, 3, 4, 5]));  // [2, 4]
console.log(sumArray([1, 2, 3, 4, 5]));    // 15
```

---

### Versi 2: Standar JavaScript Modern / ES6+ (Rekomendasi Utama)

Memanfaatkan *Arrow Functions* dan `const` untuk menghasilkan kode yang bersih, aman dari penimpaan fungsi, serta sangat ringkas:

```javascript
// 1. Mengalikan setiap elemen dengan 2
const doubleArray = arr => arr.map(e => e * 2);

// 2. Menyaring angka genap
const filterEven = arr => arr.filter(e => e % 2 === 0);

// 3. Menjumlahkan seluruh elemen
const sumArray = arr => arr.reduce((a, b) => a + b, 0);

// Uji Coba
const numbers = [1, 2, 3, 4, 5];

console.log(doubleArray(numbers)); // [2, 4, 6, 8, 10]
console.log(filterEven(numbers));  // [2, 4]
console.log(sumArray(numbers));    // 15
```

---

## 5. Ringkasan Perbedaan Metode

| Fitur / Konsep | Kode Awal | Kode Perbaikan (Modern) | Alasan Perubahan |
| :--- | :--- | :--- | :--- |
| **Penyaringan Genap** | `for (e of arr)` manual | `arr.filter(...)` | Lebih ekspresif, ringkas, dan bebas potensi *leaked variable*. |
| **Pemeriksaan Sama Dengan** | `==` (Loose) | `===` (Strict) | Mencegah *type coercion* acak di JavaScript. |
| **Arrow Function Return** | `e => { return ... }` | `e => ...` | Memanfaatkan *implicit return* agar kode lebih pendek. |
| **Deklarasi Fungsi** | `function name()` | `const name = () =>` | Menghindari potensi penimpaan fungsi (*re-assignment*) tak disengaja. |