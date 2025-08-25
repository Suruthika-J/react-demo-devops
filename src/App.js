import { useState} from 'react';
function App() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h1>React App Demo</h1>
            <p>Current Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}
export default App;
