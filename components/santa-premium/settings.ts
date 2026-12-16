const origin = 'https://santamartaschool.online'
const address = 'Jr. Los Pinos 298 (Jorge Chávez / Los Pinos), Km 11 La Libertad, Comas'
const assets = '/santa-marta/premium'

export const school = {
  name: 'Santa Marta School',
  year: 2027,
  origin,
  address,
  logo: process.env.NEXT_PUBLIC_SMS_LOGO || '/santa-marta/propuesta/logo.png',
  shareImage: '/santa-marta/propuesta/logo.png',
  day: '/santa-marta/propuesta/hero-uniforme-dia.jpg',
  night: '/santa-marta/propuesta/hero-uniforme-noche.jpg',
  schoolLife: assets + '/vida-escolar.jpg',
  email: 'iep@santamartaschool.edu.pe',
  phones: ['936 376 978', '975 284 106', '993 779 369'],
  whatsapp: '51975284106',
  intranet: process.env.NEXT_PUBLIC_SMS_INTRANET_URL || 'https://intranet.santamartaschool.online/login',
  admission: 'https://santamartaschool8.systeme.io/matricula',
  official: origin + '/',
  primary: origin + '/niveles/primaria',
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Santa Marta School ' + address),
  social: [
    ['Facebook', 'https://www.facebook.com/santamartaschool'],
    ['Instagram', 'https://www.instagram.com/santamartaschool'],
    ['YouTube', 'https://www.youtube.com/@santamartaschool1765'],
  ],
  policies: {
    terms: process.env.NEXT_PUBLIC_SMS_TERMS_URL,
    privacy: process.env.NEXT_PUBLIC_SMS_PRIVACY_URL,
  },
  informationEndpoint: process.env.NEXT_PUBLIC_SMS_INFORMATION_API,
}


export const levelPhotos = {
  inicial: assets + '/aula-inicial.jpg',
  primaria: assets + '/aula-primaria.jpg',
  computo: assets + '/sala-computo.jpg',
  ballet: assets + '/ballet.jpg',
  alimentacion: assets + '/refrigerio.jpg',
  juegos: assets + '/juegos.jpg',
  primariaDetail: assets + '/nivel-primaria.webp',
}
