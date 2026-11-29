// aramada buyuk kucuk harf turkce karakter ve noktalama sorun olmasin diye
// ornek kai'sa -> kaisa
export function normalizeForSearch(text = '') {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/â/g, 'a')
    .replace(/[^a-z0-9]/g, '')
}

// aciklamalarda br stats gibi etiketler var onlari siliyorum
export function stripTags(html = '') {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

// 3400 -> 3.400
export function formatGold(value) {
  return value.toLocaleString('tr-TR')
}
