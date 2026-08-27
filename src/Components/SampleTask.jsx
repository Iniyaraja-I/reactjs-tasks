import { useState } from 'react';
function SampleTask() {
    const [message, setMessage] = useState('Hello world');
    return (
        <>
            <h1>{message}</h1>
            <button onClick={() => setMessage('you clicked the button!')}>Click Me</button>
        </>
    )
}
export default SampleTask;