import './App.css';
import Frame340 from './components/Frame340';
import Frame420 from './components/Frame420';
import cuteDog from './assets/cute-dog.svg';

function App(): React.JSX.Element {
  return (
    <div className="App">
      <header className="App-header">
        <img src={cuteDog} className="App-logo" alt="cute dog" />
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <div style={{ marginTop: '24px' }}>
          <Frame340 />
        </div>
        <div style={{ marginTop: '24px' }}>
          <Frame420 />
        </div>
      </header>
    </div>
  );
}

export default App;
