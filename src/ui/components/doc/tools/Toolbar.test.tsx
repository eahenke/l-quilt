import { expect, it, describe } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toolbar } from './Toolbar';
import { store } from '@/state/store';
import { Provider } from 'react-redux';
import { UiComponentProvider } from '@/external/ui/components';

const createComponent = () => {
  return render(
    <UiComponentProvider>
      <Provider store={store}>
        <Toolbar />
      </Provider>
    </UiComponentProvider>
  );
};

describe('Toolbar', () => {
  it('should render ASSIGN tool', async () => {
    const user = userEvent.setup();
    createComponent();
    const assignToolIcon = screen.getByRole('button', {
      name: 'Assign to group',
    });
    expect(assignToolIcon).toBeInTheDocument();

    await user.hover(assignToolIcon);
    expect(
      screen.getByRole('tooltip', { name: 'Assign to group' })
    ).toBeInTheDocument();
  });

  it('should render ERASE tool', async () => {
    const user = userEvent.setup();
    createComponent();
    const eraseToolIcon = screen.getByRole('button', {
      name: 'Erase',
    });
    expect(eraseToolIcon).toBeInTheDocument();

    await user.hover(eraseToolIcon);
    expect(screen.getByRole('tooltip', { name: 'Erase' })).toBeInTheDocument();
  });

  it('set the current tool when clicked', async () => {
    const user = userEvent.setup();
    createComponent();
    const eraseToolIcon = screen.getByRole('button', {
      name: 'Erase',
    });
    await user.click(eraseToolIcon);
    expect(eraseToolIcon).toHaveClass('border-ring');
  });
});
