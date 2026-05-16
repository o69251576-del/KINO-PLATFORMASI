import React from 'react'
import { useParams } from 'react-router-dom';

const User = () => {
    const   { hafta_kuni } = useParams();
  return (
    <div>
        <h1>bugun:{hafta_kuni}</h1>
    </div>
  )
}

export default User;