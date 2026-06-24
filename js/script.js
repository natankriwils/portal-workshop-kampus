$(document).ready(function () {

    if ($('.filter-btn').length > 0) {

        $('.filter-btn').click(function () {

            $('.filter-btn')
                .removeClass('btn-primary text-white active')
                .addClass('btn-outline-primary');

            $(this)
                .removeClass('btn-outline-primary')
                .addClass('btn-primary text-white active');

            let value = $(this).attr('data-filter');

            if (value === "all") {
                $('.workshop-card').show();
            } else {
                $('.workshop-card').hide();
                $('.workshop-card.' + value).show();
            }
        });
    }

    if ($('#greeting').length > 0) {

        const jam = new Date().getHours();
        let ucapan = "Selamat Pagi";

        if (jam >= 11 && jam < 15) {
            ucapan = "Selamat Siang";
        } else if (jam >= 15 && jam < 18) {
            ucapan = "Selamat Sore";
        } else if (jam >= 18 || jam < 5) {
            ucapan = "Selamat Malam";
        }

        $('#greeting').text(`${ucapan} di Portal Workshop Kampus!`);
    }

    if ($('#workshopForm').length > 0) {

        let nim = $('#inputNIM').val().trim();
        let telp = $('#inputTelp').val().trim();

        if (nim.length > 13) {
            alert('NIM harus terdiri dari 13 digit!');
            return false;
        }

        if (telp !== '' && telp.length > 13) {
            alert('Nomor telepon maksimal 13 digit!');
            return false;
        }

        $('#inputNIM').on('input', function () {
            this.value = this.value.replace(/\D/g, '').slice(0, 13);
        });

        $('#inputTelp').on('input', function () {
            this.value = this.value.replace(/\D/g, '').slice(0, 13);
        });

        const hargaWorkshopMap = {
            biointech: 35000,
            gamedevelopment: 40000,
            karyatulis: 30000,
            kewirausahaan: 35000,
            publicspeaking: 30000,
            iot: 45000
        };

        const params = new URLSearchParams(window.location.search);
        const workshopDipilih = params.get('workshop');

        if (workshopDipilih) {
            $('#selectWorkshop').val(workshopDipilih);
        }

        function hitungTotal() {

            let workshopTerpilih = $('#selectWorkshop').val();
            let hargaWorkshop = hargaWorkshopMap[workshopTerpilih] || 0;

            let kategoriSiswa = $('#selectKategori').val();
            let diskon = 0;

            if (kategoriSiswa === 'mahasiswa') {
                diskon = 0.20;
            } else if (kategoriSiswa === 'pelajar') {
                diskon = 0.10;
            }

            let subtotal = hargaWorkshop - (hargaWorkshop * diskon);

            let fasilitasTerpilih = [];

            $('.facility-checkbox:checked').each(function () {

                subtotal += parseInt($(this).val());

                fasilitasTerpilih.push(
                    $(this).next('label').text().split(' (+')[0]
                );
            });

            $('#liveTotalPrice').text(
                'Rp ' + subtotal.toLocaleString('id-ID')
            );

            return {
                total: subtotal,
                fasilitas: fasilitasTerpilih.join(', ') || 'Tanpa fasilitas tambahan'
            };
        }

        $('#selectWorkshop, #selectKategori, .facility-checkbox')
            .change(hitungTotal);

        hitungTotal();

        $('#workshopForm').submit(function (e) {

            e.preventDefault();

            let nama = $('#inputNama').val().trim();
            let nim = $('#inputNIM').val().trim();
            let email = $('#inputEmail').val().trim();
            let workshop = $('#selectWorkshop').val();

            if (nama === "" || nim === "" || email === "" || !workshop) {

                alert(
                    "Mohon isi semua data pendaftaran dengan lengkap!"
                );

                return false;
            }

            let hasilHitung = hitungTotal();

            $('#resNama').text(nama);
            $('#resNIM').text(nim);
            $('#resEmail').text(email);

            $('#resWorkshop').text(
                $('#selectWorkshop option:selected')
                    .text()
                    .split(' — ')[0]
            );

            $('#resFasilitas').text(
                hasilHitung.fasilitas
            );

            $('#resTotal').text(
                'Rp ' + hasilHitung.total.toLocaleString('id-ID')
            );

            $('#summaryBox').hide().slideDown('slow');
        });

        $('#btnReset').click(function () {

            $('#workshopForm')[0].reset();

            $('#liveTotalPrice').text('Rp 0');

            $('#summaryBox').slideUp('fast');
        });
    }
});