import { useEffect, useRef, useState } from 'react';
import { Input } from '../core/input';

export type EditableTextProps = {
  children: string;
  label: string;
  onSave: (val: string) => void;
};

export const EditableText = ({
  children,
  onSave,
  label,
}: EditableTextProps) => {
  const [value, setValue] = useState(children);
  const [isEditing, setIsEditing] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.focus();
      ref.current.select();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    onSave(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSave(value);
      setIsEditing(false);
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setValue(children);
    }
  };

  // TODO: Incorporate Typography component/scale
  return !isEditing ? (
    <span onDoubleClick={() => setIsEditing(true)}>{children}</span>
  ) : (
    <Input
      ref={ref}
      aria-label={label}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      value={value}
      onChange={e => setValue(e.target.value)}
    />
  );
};
