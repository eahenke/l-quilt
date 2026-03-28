import { expect, it, describe, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EditableText, type EditableTextProps } from './EditableText';
import { store } from '@/state/store';
import { Provider } from 'react-redux';
import { UiComponentProvider } from '@/external/ui/components';

const FIXTURES: EditableTextProps = {
  children: 'Some Text',
  label: 'Rename text',
  onSave: vi.fn(),
};

const createComponent = (props: Partial<EditableTextProps> = {}) => {
  return render(
    <UiComponentProvider>
      <Provider store={store}>
        <EditableText {...FIXTURES} {...props} />
      </Provider>
    </UiComponentProvider>
  );
};

describe('EditableText', () => {
  it('should render in view mode by default', async () => {
    createComponent();
    expect(screen.getByText('Some Text')).toBeInTheDocument();
  });

  it('should allow user to edit when double clicking', async () => {
    const user = userEvent.setup();
    createComponent();
    const text = screen.getByText('Some Text');
    await user.dblClick(text);

    expect(screen.getByRole('textbox', { name: 'Rename text' })).toHaveFocus();
  });

  it('should allow user to edit and save new text when pressing Enter', async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();
    createComponent({ onSave });
    const text = screen.getByText('Some Text');
    await user.dblClick(text);
    const input = screen.getByRole('textbox', { name: 'Rename text' });
    await user.keyboard('{Delete}');
    await user.type(input, 'New text');
    await user.keyboard('{Enter}');
    expect(onSave).toHaveBeenCalledWith('New text');
  });

  it('should allow user to edit and save new text when clicking off', async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();
    createComponent({ onSave });
    const text = screen.getByText('Some Text');
    await user.dblClick(text);
    const input = screen.getByRole('textbox', { name: 'Rename text' });
    await user.keyboard('{Delete}');
    await user.type(input, 'New text');
    await user.click(input.parentElement as Element);
    expect(onSave).toHaveBeenCalledWith('New text');
  });

  it('should cancel changes when pressing ESC', async () => {
    const user = userEvent.setup();
    createComponent();
    const text = screen.getByText('Some Text');
    await user.dblClick(text);
    const input = screen.getByRole('textbox', { name: 'Rename text' });
    await user.type(input, 'New text');
    await user.keyboard('{Escape}');
    expect(screen.getByText('Some Text')).toBeInTheDocument();
  });
});
