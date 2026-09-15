// Svetainės konfigūracija.
// El. pašto adresas, į kurį siunčiamos rezervacijų užklausos.
export const BOOKING_EMAIL = "sablauskas.laurynas@gmail.com";

// (Neprivaloma) Web3Forms — nemokamas formų siuntimo servisas be backend'o.
// 1. Susikurkite nemokamą access key: https://web3forms.com
// 2. Įrašykite jį .env faile kaip:  VITE_WEB3FORMS_KEY=jūsų-raktas
// Jei raktas nenustatytas, forma naudos `mailto:` (atsidaro el. pašto programa).
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";
