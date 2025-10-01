import React from 'react';

export const Button = ({ children, textSamll, onClick }) => {
	return (
		<button
			onClick={onClick}
			className={`border border-Neutral-300
                px-5 py-2 rounded-full hover:bg-Neutral-600 cursor-pointer hover:text-Neutral-0 
                dark:text-Neutral-0 dark:border-Neutral-600 dark:bg-Neutral-800 dark:hover:bg-Red-700 
                dark:hover:text-Neutral-900 ${
									textSamll ? 'text-base' : 'text-[1.25rem]'
								}`}
		>
			{children}
		</button>
	);
};
