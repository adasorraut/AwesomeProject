import { render } from '@testing-library/react-native';
import Header from '../src/components/Header';

describe('Header Component', () => {
  it('render component correctly', () => {
    const { getByText } = render(<Header title="Ada" />);
    expect(getByText('Ada')).toBeTruthy();
  });
});
