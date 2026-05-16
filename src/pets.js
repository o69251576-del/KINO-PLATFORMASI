import React from 'react'

const friends = () => {
    const hayvonlar = [
  {turi:"yirtqich", ism:"sher", yosh: 6},
  {turi:"uy hayvoni", ism:"kuchuk", yosh: 4},
  {turi:"uy hayvoni", ism:"mushik", yosh: 3},
  {turi:"erkin qush", ism:"qaldirg'och", yosh: 2},
  {turi:"uy hayvoni ", ism:"kaptar", yosh: 1},
    ]
  return (
    <div>
    <h2>HAYVONLAR ROYHATI</h2>
{hayvonlar.map((hayvon) => (
    <div key={hayvon.id}>
        <p>ism: {hayvon.ism}</p>
        <p>turi:{hayvon.turi}</p>
        <p>yosh: {hayvon.yosh}</p>
        <hr/>
    </div>
))}

    </div>
  );
};

export default friends;