import useCounterStore from './store/useCounterStore'

function App() {
  const { count, increment, decrement } = useCounterStore()

  return (
    <div className="container">
      <h1 className="title">Counter</h1>
      <div className="counter">
        <button className="btn" onClick={decrement}>-</button>
        <span className="count">{count}</span>
        <button className="btn" onClick={increment}>+</button>
      </div>
    </div>
  )
}

export default App
