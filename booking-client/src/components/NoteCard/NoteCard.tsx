import "./NoteCard.css";

export type NoteCardProps = {
	title: string;
	text: string;
};

export const NoteCard = ({ title, text }: NoteCardProps) => {
	return (
		<div className="note-card-container">
			<h3 className="note-card-title">{title}</h3>
			<p className="note-card-text">{text}</p>
		</div>
	);
};
