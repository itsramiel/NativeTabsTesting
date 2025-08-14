import { render, screen } from '@testing-library/react-native';
import App from './App';

test('App', () => {
  render(<App />);

  screen.debug();
});
