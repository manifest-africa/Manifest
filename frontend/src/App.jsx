import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    fetch('http://localhost:4000/api/health')
      .then((res) => res.json())
      .then((data) => setMessage(data.status))
      .catch((err) => setMessage(err.message))
  }, [])

  return (
    <>
      <h1>Manifest</h1>
      <p>{message}</p>
    </>
  )
}

export default App