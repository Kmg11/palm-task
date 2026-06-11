import "./Input.css";

export type InputProps = {
	label: string;
	labelFor: string;
	inputProps: React.InputHTMLAttributes<HTMLInputElement>;
};

export const Input = ({ label, labelFor, inputProps }: InputProps) => {
	return (
		<div className="input-container">
			<label htmlFor={labelFor}>{label}</label>

			<input id={labelFor} {...inputProps} />
		</div>
	);
};
