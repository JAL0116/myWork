import './InputCheckbox.css';

type InputCheckboxProps = {
  label: string;
  defaultChecked?: boolean;
};

const InputCheckbox = ({
  label,
  defaultChecked = false,
}: InputCheckboxProps) => {
  return (
    <label className="input-checkbox">
      <input type="checkbox" defaultChecked={defaultChecked} />
      <span>{label}</span>
    </label>
  );
};

export default InputCheckbox;
