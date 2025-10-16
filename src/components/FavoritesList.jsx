import { useEffect, useState } from 'react';
import { supabase } from '../supabase/supabaseClient';

export const FavoritesList = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    const { data, error } = await supabase
      .from('favorites')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error(error);
    else setFavorites(data);
  };

  return (
    <>
      <h2>Mis GIFs Favoritos ❤️</h2>
      <div className="card-grid">
        {favorites.map(fav => (
          <div key={fav.id} className="card">
            <img src={fav.url} alt={fav.title} />
            <p>{fav.title}</p>
          </div>
        ))}
      </div>
    </>
  );
};
