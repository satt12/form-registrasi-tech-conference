import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import './App.css'; // Kita akan buat file CSS ini

function App() {
  // 1. Inisialisasi React Hook Form (sudah diperbaiki, 'watch' dihapus)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset, // Kita akan gunakan reset untuk mengosongkan form
  } = useForm({
    mode: 'onTouched', // Validasi akan berjalan saat input disentuh (blur)
  });

  // 2. State untuk feedback submit (sesuai permintaan)
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  // 3. Fungsi validasi password kustom (sesuai permintaan)
  const validatePassword = (value) => {
    if (value.length < 8) {
      return 'Password harus 8+ karakter, mengandung angka & simbol';
    }
    if (!/\d/.test(value)) {
      return 'Password harus 8+ karakter, mengandung angka & simbol';
    }
    if (!/[!@#$%^&*]/.test(value)) {
      return 'Password harus 8+ karakter, mengandung angka & simbol';
    }
    return true; // Validasi lolos
  };

  // 4. Fungsi onSubmit (yang dipanggil oleh handleSubmit)
  const onSubmit = (data) => {
    console.log('Data Formulir:', data);
    setSubmittedName(data.fullName); // Simpan nama untuk pesan sukses
    setIsSubmitted(true); // Tampilkan pesan sukses
    reset(); // Kosongkan form setelah submit berhasil
  };

  // 5. useEffect untuk menghilangkan pesan sukses (sesuai permintaan)
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        setIsSubmitted(false);
        setSubmittedName(''); // Bersihkan nama
      }, 3000); // Pesan akan hilang setelah 3 detik

      // Cleanup function untuk membersihkan timer
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]); // Efek ini bergantung pada state `isSubmitted`

  return (
    <div className="form-container">
      <h1>Formulir Registrasi Tech Conference</h1>
      
      {/* 6. Tampilkan pesan sukses jika isSubmitted true */}
      {isSubmitted && (
        <div className="success-message">
          Registrasi Berhasil, {submittedName}!
        </div>
      )}

      {/* 7. `handleSubmit` dari RHF akan membungkus `onSubmit` kita.
           Ia akan otomatis mencegah submit jika ada error validasi.
           `noValidate` menonaktifkan validasi bawaan browser.
      */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        
        {/* Field 1: Nama Lengkap */}
        <div className="form-group">
          <label>Nama Lengkap</label>
          <input
            {...register('fullName', {
              required: 'Nama lengkap wajib diisi',
            })}
          />
          {errors.fullName && <p className="error">{errors.fullName.message}</p>}
        </div>

        {/* Field 2: Username */}
        <div className="form-group">
          <label>Username</label>
          <input
            {...register('username', {
              required: 'Username wajib diisi',
              minLength: {
                value: 6,
                message: 'Username minimal 6 karakter',
              },
              maxLength: {
                value: 20,
                message: 'Username maksimal 20 karakter',
              },
            })}
          />
          {errors.username && <p className="error">{errors.username.message}</p>}
        </div>

        {/* Field 3: Email */}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            {...register('email', {
              required: 'Email wajib diisi',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Format email tidak valid',
              },
            })}
          />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>

        {/* Field 4: Password (dengan validasi kustom) */}
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            {...register('password', {
              required: 'Password wajib diisi',
              validate: validatePassword, // Panggil fungsi kustom di sini
            })}
          />
          {errors.password && <p className="error">{errors.password.message}</p>}
        </div>

        {/* Field 5: Umur */}
        <div className="form-group">
          <label>Umur</label>
          <input
            type="number"
            {...register('age', {
              required: 'Umur wajib diisi',
              valueAsNumber: true, // Konversi nilai ke angka
              min: {
                value: 18,
                message: 'Peserta harus berusia antara 18 dan 100 tahun',
              },
              max: {
                value: 100,
                message: 'Peserta harus berusia antara 18 dan 100 tahun',
              },
            })}
          />
          {errors.age && <p className="error">{errors.age.message}</p>}
        </div>

        {/* Field 6: Tipe Tiket */}
        <div className="form-group">
          <label>Tipe Tiket</label>
          <select {...register('ticketType', { required: 'Anda harus memilih tipe tiket' })}>
            <option value="">-- Pilih Tipe Tiket --</option>
            <option value="General Access">General Access</option>
            <option value="VIP">VIP</option>
            <option value="Student">Student</option>
          </select>
          {errors.ticketType && <p className="error">{errors.ticketType.message}</p>}
        </div>

        {/* Field 7: Situs Web Pribadi (Opsional) */}
        <div className="form-group">
          <label>Situs Web Pribadi (Opsional)</label>
          <input
            {...register('websiteUrl', {
              pattern: {
                // Regex diperbaiki: backslash (\) yang tidak perlu di dalam [] dihapus
                value: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)?\/?$/,
                message: 'Format URL tidak valid',
              },
            })}
          />
          {errors.websiteUrl && <p className="error">{errors.websiteUrl.message}</p>}
        </div>

        {/* Field 8: Syarat & Ketentuan */}
        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            id="agreeToTerms"
            {...register('agreeToTerms', {
              required: 'Anda harus menyetujui syarat dan ketentuan',
            })}
          />
          <label htmlFor="agreeToTerms">Setuju dengan Syarat & Ketentuan</label>
        </div>
        {errors.agreeToTerms && <p className="error checkbox-error">{errors.agreeToTerms.message}</p>}
        
        <button type="submit" className="submit-btn">Daftar</button>
      </form>
    </div>
  );
}

export default App;
