import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '56116707-e9227c31c48c3a53a77242256';

export function getImagesByQuery(query) {
  return axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
    },
  });
}
