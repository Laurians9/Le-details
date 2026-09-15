// Svetainės konfigūracija.
// El. pašto adresas, į kurį siunčiamos rezervacijų užklausos.
export const BOOKING_EMAIL = "sablauskas.laurynas@gmail.com";

// Web3Forms — nemokamas formų siuntimo servisas be backend'o.
// Rezervacijos siunčiamos tiesiai į el. paštą, susietą su šiuo raktu (web3forms.com).
// Raktą galima keisti čia arba per aplinkos kintamąjį VITE_WEB3FORMS_KEY.
// (Web3Forms access key saugus laikyti front-end kode — jis leidžia tik siųsti formą.)
export const WEB3FORMS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || "bb5abd35-244a-4e7f-ac7c-8ea16f8f77a6";
