import axios from 'axios';
import { CatFactResponse } from '../../type';

export const ContentClient = {
  getListFact: async (): Promise<CatFactResponse> => {
    const response = await axios.get('https://catfact.ninja/facts');
    return response.data;
  },
};
