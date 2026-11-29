// tum api istekleri burda riot data dragon kullaniyorum key gerekmiyor
// https://developer.riotgames.com/docs/lol#data-dragon

const BASE_URL = 'https://ddragon.leagueoflegends.com'
const LANGUAGE = 'tr_TR'

async function getJSON(url) {
  const response = await fetch(url)
  // olmayan bir sey istenince 403 veya 404 donuyor
  if (response.status === 403 || response.status === 404) {
    throw new Error('Aradığın kayıt bulunamadı.')
  }
  if (!response.ok) {
    throw new Error(`Sunucu ${response.status} hatası verdi.`)
  }
  return response.json()
}

// guncel yama listedeki ilk eleman
export async function getLatestVersion() {
  const versions = await getJSON(`${BASE_URL}/api/versions.json`)
  return versions[0]
}

export async function getChampions() {
  const version = await getLatestVersion()
  const json = await getJSON(`${BASE_URL}/cdn/${version}/data/${LANGUAGE}/champion.json`)
  // api obje olarak veriyor diziye ceviriyorum
  const champions = Object.values(json.data)
  return { version, champions }
}

export async function getChampion(id) {
  const version = await getLatestVersion()
  const json = await getJSON(`${BASE_URL}/cdn/${version}/data/${LANGUAGE}/champion/${id}.json`)
  return { version, champion: json.data[id] }
}

export async function getItems() {
  const version = await getLatestVersion()
  const json = await getJSON(`${BASE_URL}/cdn/${version}/data/${LANGUAGE}/item.json`)
  // id anahtar olarak geliyor onu objenin icine ekliyorum
  const items = Object.entries(json.data).map(([id, item]) => ({ id, ...item }))
  return { version, items }
}

export async function getRuneTrees() {
  const version = await getLatestVersion()
  const trees = await getJSON(`${BASE_URL}/cdn/${version}/data/${LANGUAGE}/runesReforged.json`)
  return { version, trees }
}

// resim linkleri
export const images = {
  championIcon: (version, file) => `${BASE_URL}/cdn/${version}/img/champion/${file}`,
  championLoading: (id) => `${BASE_URL}/cdn/img/champion/loading/${id}_0.jpg`,
  spell: (version, file) => `${BASE_URL}/cdn/${version}/img/spell/${file}`,
  passive: (version, file) => `${BASE_URL}/cdn/${version}/img/passive/${file}`,
  item: (version, file) => `${BASE_URL}/cdn/${version}/img/item/${file}`,
  rune: (iconPath) => `${BASE_URL}/cdn/img/${iconPath}`,
}
