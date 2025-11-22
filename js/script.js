// ========================================
// WELCOMING SPEECH - Mengubah "Hi Name" dengan nama user
// ========================================

// Fungsi untuk menampilkan welcoming speech
function displayWelcomeMessage() {
    // Nama yang akan ditampilkan
    const userName = "Dio Kurnia Sandi";

    // Mengubah teks welcome
    const welcomeText = document.getElementById('welcome-text');
    welcomeText.textContent = `Hi ${userName}, Welcome To Website`;
}

// Jalankan fungsi saat halaman dimuat
window.addEventListener('load', displayWelcomeMessage);


// ========================================
// FORM VALIDATION - Validasi form "Message Us"
// ========================================

// Ambil elemen form
const messageForm = document.getElementById('messageForm');

// Event listener untuk form submit
messageForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah form submit default

    // Reset semua error messages
    clearErrors();

    // Ambil nilai dari input
    const name = document.getElementById('name').value.trim();
    const birthdate = document.getElementById('birthdate').value;
    const gender = document.getElementById('gender').value;
    const message = document.getElementById('message').value.trim();

    // Flag untuk validasi
    let isValid = true;

    // Validasi Name
    if (name === "") {
        showError('nameError', 'Nama wajib diisi');
        isValid = false;
    }

    // Validasi Tanggal Lahir
    if (birthdate === "") {
        showError('birthdateError', 'Tanggal lahir wajib diisi');
        isValid = false;
    }

    // Validasi Jenis Kelamin
    if (gender === "") {
        showError('genderError', 'Jenis kelamin wajib dipilih');
        isValid = false;
    }

    // Validasi Message
    if (message === "") {
        showError('messageError', 'Pesan wajib diisi');
        isValid = false;
    }

    // Jika semua validasi berhasil
    if (isValid) {
        // Tampilkan hasil di kotak sebelah kanan
        displayFormResult(name, birthdate, gender, message);

        // Tampilkan pesan sukses
        alert(`Terima kasih ${name}! Data Anda berhasil disubmit.`);

        // Reset form
        messageForm.reset();
    }
});

// Fungsi untuk menampilkan error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
}

// Fungsi untuk menghapus semua error messages
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(function(element) {
        element.textContent = '';
    });
}

// Fungsi untuk menampilkan hasil form di sebelah kanan
function displayFormResult(name, birthdate, gender, message) {
    const contactInfo = document.querySelector('.contact-info');

    // Ambil tanggal hari ini
    const today = new Date();
    const submitDate = today.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Format tanggal lahir
    const birthDateObj = new Date(birthdate);
    const formattedBirthdate = birthDateObj.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    contactInfo.innerHTML = `
        <h3>Hasil Submit</h3>
        <p><strong>Tanggal Submit:</strong></p>
        <p>${submitDate}</p>

        <p><strong>Nama:</strong></p>
        <p>${name}</p>

        <p><strong>Tanggal Lahir:</strong></p>
        <p>${formattedBirthdate}</p>

        <p><strong>Jenis Kelamin:</strong></p>
        <p>${gender}</p>

        <p><strong>Pesan:</strong></p>
        <p>${message}</p>
    `;
}


