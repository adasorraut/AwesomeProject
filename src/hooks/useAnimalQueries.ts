import { useQuery } from '@tanstack/react-query';
import { ContentClient } from '../api/content/ContentAPI';

export const useGetListFact = () => {
  return useQuery({
    queryKey: ['CatFacts'],
    queryFn: ContentClient.getListFact,
  });
};
