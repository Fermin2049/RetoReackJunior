import { Button } from '../ComponenFilters/button';
import { Toggle } from 'rsuite';
import 'rsuite/Toggle/styles/index.css';

export const Card = ({ logo, name, description, isActive, toggleStatus }) => {
	return (
		<div className="bg-Neutral-0 rounded-b-lg p-4 shadow-sm dark:bg-Neutral-800">
			<div className="flex gap-4 items-start mb-10">
				<img src={logo} alt={name} />
				<div>
					<h2 className="text-[1.25rem] font-bold mb-2 dark:text-Neutral-300">
						{name}
					</h2>
					<p className="text-Neutral-600 text-[.937rem] dark:text-Neutral-300">
						{description}
					</p>
				</div>
			</div>
			<div className="flex justify-between items-center">
				<Button textSamll>Remove</Button>
				<Toggle checked={isActive} color="red" onChange={toggleStatus} />
			</div>
		</div>
	);
};
