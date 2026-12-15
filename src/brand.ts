export type Wallet = {
  id: string
  name: string
  href: string
}

export const brand = {
  name: 'Super Smash Burger',
  tagline: 'Food truck · Pila',
  alias: 'PILA.SMASH',
  titular: 'Ezequiel Carlos Colunga Acha',
  logo: `${import.meta.env.BASE_URL}logo.svg`,
  favicon: `${import.meta.env.BASE_URL}logo.svg`,
  links: {
    instagram: 'https://instagram.com/supersmashburger.pila',
    menu: 'https://supersmashburger.com.ar',
  },
} as const

export const wallets: Wallet[] = [
  {
    id: 'mercadopago',
    name: 'Mercado Pago',
    href: 'https://852u.adj.st/?adj_t=22ptt0yf&adj_deep_link=mercadopago%3A%2F%2F&adj_fallback=https%3A%2F%2Fwww.mercadopago.com.ar',
  },
  {
    id: 'modo',
    name: 'MODO',
    href: 'https://modo.com.ar/send-modo',
  },
  {
    id: 'brubank',
    name: 'Brubank',
    href: 'https://brubank.com/app/',
  },
  {
    id: 'naranjax',
    name: 'Naranja X',
    href: 'https://app.naranjax.com/',
  },
  {
    id: 'personalpay',
    name: 'Personal Pay',
    href: 'https://personalpay.go.link/',
  },
  {
    id: 'cuentadni',
    name: 'Cuenta DNI',
    href: 'https://play.google.com/store/apps/details?id=ar.com.bancoprovincia.CuentaDNI',
  },
  {
    id: 'bna',
    name: 'BNA+',
    href: 'https://play.google.com/store/apps/details?id=ar.com.bna.digital',
  },
  {
    id: 'santander',
    name: 'Santander',
    href: 'https://www.santander.com.ar/applink',
  },
]
