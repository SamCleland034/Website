import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock(
  'react-router-dom',
  () => ({
    Routes: ({ children }) => <>{children}</>,
    Route: ({ path, element }) => (path === '/' ? element : null),
    Link: ({ to, children, ...props }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
    useLocation: () => ({ pathname: '/', state: null }),
    useNavigate: () => jest.fn(),
  }),
  { virtual: true }
);

beforeAll(() => {
  window.matchMedia =
    window.matchMedia ||
    function () {
      return {
        matches: false,
        addListener: () => {},
        removeListener: () => {},
      };
    };

  window.IntersectionObserver =
    window.IntersectionObserver ||
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };

  window.scrollTo = () => {};
});

test('renders Sam Cleland portfolio hero and key sections', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /Sam Cleland/i })).toBeInTheDocument();
  expect(screen.getByText(/Applied AI Engineer & FinTech Systems Builder/i)).toBeInTheDocument();
  expect(screen.getByText(/Professional Background/i)).toBeInTheDocument();
  expect(screen.getByText(/Academic Foundation/i)).toBeInTheDocument();
});
