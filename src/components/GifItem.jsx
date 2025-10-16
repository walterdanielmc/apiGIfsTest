import { supabase } from '../supabase/supabaseClient';

export const GifItem = ({ title, url, id }) => {

  const saveFavorite = async () => {
    const { error } = await supabase
      .from('favorites')
      .insert([{ title, url }]);
    
    if (error) {
      console.error('Error al guardar:', error.message);
    } else {
      alert('GIF guardado en favoritos 🎉');
    }
  };

  return (
    <div className="card">
      <img src={ url } alt={ title } />
      <p>{ title }</p>
      <button onClick={saveFavorite}>Guardar</button>
    </div>
  );
};

/*
export const GifItem = ({ title, url, id }) => {

  return (
    <div className="card">
        <img src={ url } alt={ title } />
        <p>{ title }</p>
    </div>
  )
}*/