import { useEffect, useState } from 'react'

function App() {
  const [data, setData] = useState(null)

  useEffect(() => {
    const tg = window.Telegram.WebApp

    tg.ready()

    setData({
      initData: tg.initData,
      user: tg.initDataUnsafe.user,
    })
  }, [])

  return (
    <div style={{ padding: '20px', color: 'white' }}>
      <h1>Telegram Mini App</h1>

      <h2>Init Data:</h2>

      <textarea value={data?.initData || ''} rows={10} cols={50} readOnly />

      <h2>User:</h2>

      <pre>{JSON.stringify(data?.user, null, 2)}</pre>
    </div>
  )
}

export default App
