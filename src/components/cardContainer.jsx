import data from '../../data.json';
import { Card } from './ComponenCard/card';

export const CardContainer = () => {
	return (
		<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
			{data.map((item) => (
				<Card key={item.name} {...item} />
			))}
		</div>
	);
};
