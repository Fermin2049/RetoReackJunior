import React from 'react';
import { Button } from '../components/ComponenFilters/button';

export const Filters = ({ filter, setFilter }) => {
	return (
		<div className="mb-6 md:flex md:items-center md:justify-between">
			<h2 className="dark:text-Neutral-0 text-center text-[2.125rem] font-bold mb-6 md:mb-0">
				Extencsion List
			</h2>
			<div className="flex justify-between md:gap-4 ">
				<Button onClick={() => setFilter('all')} textSamll={filter === 'all'}>
					All
				</Button>
				<Button
					onClick={() => setFilter('active')}
					textSamll={filter === 'active'}
				>
					Active
				</Button>
				<Button
					onClick={() => setFilter('inactive')}
					textSamll={filter === 'inactive'}
				>
					Inactive
				</Button>
			</div>
		</div>
	);
};
