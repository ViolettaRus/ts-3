import { CommentDTO } from './comment.types';

export const getData = async (url: string): Promise<CommentDTO[]> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return await response.json();
}

