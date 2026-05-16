
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Albobms = () => {
  const [Alboms, setAlboms] = useState([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/albums")
      .then((res) => setAlboms(res.data));
  }, []);

  const addNewAlboms = () => {
    const newAlboms = {
      id: Date.now(),
      title: title,
      body: body
    };

    
    setAlboms([newAlboms, ...Alboms]);


    axios.post("https://jsonplaceholder.typicode.com/albums", newAlboms)
      .then(res => console.log(res.data));
  };

  return (
    <div>
      <input
        type="text"
        placeholder="new alboms"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="add body"
        onChange={(e) => setBody(e.target.value)}
      />
      <button onClick={addNewAlboms}>add Alboms</button>

      {Alboms.map((item) => (
        <div key={item.id}>
          <h4>{item.id}</h4>
          <h4>{item.title}</h4>
        </div>
      ))}
    </div>
  );
};

export default Albobms;