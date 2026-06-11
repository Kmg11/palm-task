import "./Loading.css";

export type LoadingProps = {
	loadingText: string;
};

export const Loading = ({ loadingText }: LoadingProps) => {
	return (
		<div className="loading-container">
			<div className="loading-spinner" />

			<span>{loadingText}</span>
		</div>
	);
};
