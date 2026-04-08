// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Beranda from './components/beranda/Beranda';
import Product from './components/Product';
import Allproduct from './components/beranda/All-product';
import BerandaPayments from './components/payments/berandapayement';
import BerandaBayar from './components/Bayar/Berandabayar';
import SuccessPayments from './components/payments/successpayment';
import UbahPayment from './components/payments/ubahpayment';
import CancelPayments from './components/payments/cancellpayment';
import PesananIndex from './components/Pesanan/BerandaPesanan';
import BerandaKelas from './components/Kelas/BerandaKelas';
import BerandaProfil from './components/Profil/BerandaProfil';
import BerandaVideos from './components/video/BerandaVideos';
import LayoutAturanAwal from './components/aturan/aturan-awal/LayoutAturanAwal';
import LayoutAturanTengah from './components/aturan/aturan-tengah/LayoutAturanTengah';
import LayoutAturanAkhir from './components/aturan/aturan-akhir/LayoutAturanAkhir';
import LayoutSoalAwal from './components/Soal/Soal Awal/LayoutSoalAwal';
import LayoutSoalTengah from './components/Soal/Soal Tengah/LayoutSoalTengah';
import LayoutSoalAkhir from './components/Soal/Soal Akhir/LayoutSoalAkhir';
import ModalSubmit from './components/Soal/submit/ModalSubmit';
import CongratsContainerCongrats from './components/congrats/CongratsContainerCongrats';
import MainContainerTryAgain from './components/Try Again/MainContainerTryAgain';
import DashboardRangkuman from './components/Rangkuman/DashboardRangkuman';
import HalamanSelesai from './components/Selesai/HalamanSelesai';
import HalamanSertifikat from './components/Sertifikat/HalamanSertifikat';
import FormKelas from './components/Kelas/FormKelas';
import FormPesanan from './components/Pesanan/FormPesanan';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/all-product" element={<Allproduct />} />
        <Route path="/product" element={<Product />} />
        <Route path="/payments" element={<BerandaPayments />} />
        <Route path="/berandabayar" element={<BerandaBayar />} />
        <Route path="/success" element={<SuccessPayments />} />
        <Route path="/cancel" element={<CancelPayments />} />
        <Route path="/ubah" element={<UbahPayment />} />
        <Route path="/pesanan" element={<PesananIndex />} />
        <Route path="/pesanan/tambah" element={<FormPesanan />} />
<Route path="/pesanan/edit/:id" element={<FormPesanan />} />
        <Route path="/kelas" element={<BerandaKelas />} />
        <Route path="/kelas/tambah" element={<FormKelas />} />
        <Route path="/kelas/edit/:id" element={<FormKelas />} />
        <Route path="/profil" element={<BerandaProfil />} />
        <Route path="/video" element={<BerandaVideos />} />
        <Route path="/aturanAwal" element={<LayoutAturanAwal />} />
        <Route path="/aturanTengah" element={<LayoutAturanTengah />} />
        <Route path="/aturanAkhir" element={<LayoutAturanAkhir />} />
        <Route path="/soalAwal" element={<LayoutSoalAwal />} />
        <Route path="/soalTengah" element={<LayoutSoalTengah />} />
        <Route path="/soalAkhir" element={<LayoutSoalAkhir />} />
        <Route path="/submit" element={<ModalSubmit />} />
        <Route path="/congrats" element={<CongratsContainerCongrats />} />
        <Route path="/tryAgain" element={<MainContainerTryAgain />} />
        <Route path="/review" element={<CongratsContainerCongrats />} />
        <Route path="/rangkuman" element={<DashboardRangkuman />} />
        <Route path="/selesai" element={<HalamanSelesai />} />
        <Route path="/sertifikat" element={<HalamanSertifikat />} />
      </Routes>
    </Router>
  );
}

export default App;
