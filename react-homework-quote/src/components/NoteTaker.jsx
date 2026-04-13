import React, { useState, useEffect } from 'react';

const NoteTaker = () => {
  const [note, setNote] = useState('');

  const handleChange = (event) => {
    setNote(event.target.value);
  };

  useEffect(() => {
    localStorage.setItem('savedNote', note);
  }, [note]); 

  return (
    <div>
      <h1>Мои заметки</h1>
      <textarea
        placeholder="заметка"
        rows="15"
        cols="30"
        value={note}
        onChange={handleChange}
      ></textarea>
    </div>
  );
};

export default NoteTaker;