import { UiComponentProvider } from '@/external/ui/components';
import { store } from '@/state/store';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import { GroupControl } from './GroupControl';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const createComponent = () => {
  return render(
    <UiComponentProvider>
      <Provider store={store}>
        <GroupControl />
      </Provider>
    </UiComponentProvider>
  );
};

describe('GroupControl', () => {
  it('should render current groups', () => {
    createComponent();
    expect(screen.getByText('Group 1')).toBeInTheDocument();
  });

  it('should add group when button clicked', async () => {
    const user = userEvent.setup();
    createComponent();
    const addButton = screen.getByRole('button', { name: 'Add Group' });
    await user.click(addButton);
    expect(screen.getByText('Group 2')).toBeInTheDocument();
  });
});
