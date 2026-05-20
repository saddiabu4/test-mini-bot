import { useEffect } from 'react'

function App() {
  useEffect(() => {
    const tg = window.Telegram.WebApp

    tg.ready()

    console.log(tg)

    console.log('INIT DATA:')
    console.log(tg.initData)

    console.log('USER:')
    console.log(tg.initDataUnsafe)
  }, [])

  return <h1>Telegram Mini App</h1>
}

export default App
