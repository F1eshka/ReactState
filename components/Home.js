import React from 'react'

function Home({ onButtonClick }) {
  return (
    <div>
      <h1>Головна сторінка</h1>
      {}
      <button onClick={onButtonClick}>Додати +1</button>
    </div>
  )
}

export default Home