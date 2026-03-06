import { expect, it, describe } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IconButton, type IconButtonProps } from './IconButton';
import { store } from '@/state/store';
import { Provider } from 'react-redux';
import { UiComponentProvider } from '@/external/ui/components';
import { Pointer } from 'lucide-react';

const FIXTURES: IconButtonProps = {
  icon: <Pointer />,
};

const createComponent = (props: Partial<IconButtonProps> = {}) => {
  return render(
    <UiComponentProvider>
      <Provider store={store}>
        <IconButton {...FIXTURES} {...props} />
      </Provider>
    </UiComponentProvider>
  );
};

describe('IconButton', () => {
  it('should render accessible icon button', async () => {
    createComponent({ 'aria-label': 'button label' });
    const iconButton = screen.getByRole('button', {
      name: 'button label',
    });
    expect(iconButton).toBeInTheDocument();
  });

  it('should render tooltip when included', async () => {
    const user = userEvent.setup();
    createComponent({
      tooltip: 'Tooltip content',
      'aria-label': 'button label',
    });
    const iconButton = screen.getByRole('button', {
      name: 'button label',
    });
    expect(iconButton).toBeInTheDocument();

    await user.hover(iconButton);
    expect(
      screen.getByRole('tooltip', { name: 'Tooltip content' })
    ).toBeInTheDocument();
  });
});
