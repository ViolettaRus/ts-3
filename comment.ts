import { COMMENTS_URL } from './comment.constants';
import { getData } from './comment.utils';

getData(COMMENTS_URL)
  .then(data => {
    data.forEach(item => {
      console.log(`ID: ${item.id}, Email: ${item.email}`);
    });
  })
  .catch(error => {
    console.error('Error fetching data:', error);
  });

/**
 * ID: 1, Email: Eliseo...
 * ID: 2, Email: Jayne_Kuhic...
 * ID: 3, Email: Nikita...
 * ID: 4, Email: Lew...
 * ...
 */