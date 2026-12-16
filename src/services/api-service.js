import axios from 'axios';

const BASE_URL = 'https://backend-oksana-openko-sexologist.vercel.app';

export async function addContact(formData) {
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: formData,
  };

  const { data } = await axios.post(
    `${BASE_URL}/api/application`,
    formData,
    options
  );

  return data;
}
