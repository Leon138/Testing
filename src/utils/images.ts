const BASE_URL = process.env.NODE_ENV === 'production' 
  ? process.env.PUBLIC_URL || '/testing' 
  : '';

export const getImage = (name: string) => `${BASE_URL}/assets/img/${name}`;