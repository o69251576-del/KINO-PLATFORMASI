import React from 'react'

const friends = () => {
    const oquvchilar = [
  {id:1, ism:"lochinbek", yosh: 12},
  {id:2, ism:"anvar", yosh: 10},
  {id:3, ism:"hojakbar", yosh: 13},
  {id:4, ism:"jasur", yosh: 11},
  {id:5, ism:"ahmad", yosh: 14},
    ]
  return (
    <div>
    <h2>O'QUVCHILAR ROYHATI!</h2>
{oquvchilar.map((oquvchi) => (
    <div key={oquvchi.id}>
        <p>ism: {oquvchi.ism}</p>
        <p>id: {oquvchi.id}</p>
        <p>yosh: {oquvchi.yosh}</p>
        <hr/>
    </div>
))}

    </div>
  );
};

export default friends;