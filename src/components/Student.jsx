import React from 'react'

export default function Student({item}) {
  return (
    <div className='student__item'>
      <h4>Id: {item.id}</h4>
      <h4>Name: {item.name}</h4>
      <h5>Age: {item.age}</h5>
      <h5>Gender: {item.gender}</h5>
      <h5>Major: {item.major}</h5>
    </div>
  )
}
