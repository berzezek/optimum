export interface Language {
  code: 'en' | 'ru';
  name: string;
  flag: string;
}

export interface Translation {
  nav: {
    home: string;
    about: string;
    // products: string;
    services: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  about: {
    title: string;
    description: string;
    experience: string;
    clients: string;
    countries: string;
  };
  // products: {
  //   title: string;
  //   subtitle: string;
  //   redWines: string;
  //   whiteWines: string;
  //   sparklingWines: string;
  //   premiumWines: string;
  // };
  services: {
    title: string;
    wholesale: string;
    wholesaleDesc: string;
    logistics: string;
    logisticsDesc: string;
    consulting: string;
    consultingDesc: string;
    quality: string;
    qualityDesc: string;
  };
  contact: {
    title: string;
    address: string;
    phone_1: string;
    phone_2: string;
    email: string;
    workingHours: string;
    getInTouch: string;
  };
}