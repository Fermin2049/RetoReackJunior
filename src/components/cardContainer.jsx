import { Card } from './ComponenCard/card';

export const CardContainer = ({ filter, cards, setCards }) => {
	const filteredData = cards.filter((item) => {
		if (filter === 'active') return item.isActive;
		if (filter === 'inactive') return !item.isActive;
		return true; // 'all'
	});

	return (
		<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
			{filteredData.map((item) => (
				<Card
					key={item.name}
					{...item}
					toggleStatus={() => {
						setCards((prev) =>
							prev.map((c) =>
								c.name === item.name ? { ...c, isActive: !c.isActive } : c
							)
						);
					}}
				/>
			))}
		</div>
	);
};
