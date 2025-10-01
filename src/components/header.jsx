import { useState, useEffect } from 'react';

export const Header = () => {
	const [isDarkMode, setIsDarkMode] = useState(false);

	// Leer el estado guardado al cargar la página
	useEffect(() => {
		const savedMode = localStorage.getItem('darkMode');
		if (savedMode === 'true') {
			document.documentElement.classList.add('dark');
			setIsDarkMode(true);
		}
	}, []);

	const handleClick = () => {
		const newMode = !isDarkMode;
		setIsDarkMode(newMode);
		localStorage.setItem('darkMode', newMode);
		document.documentElement.classList.toggle('dark', newMode);
	};

	return (
		<div className="bg-Neutral-0 flex justify-between h-[66px] px-3 py-2 rounded-[10px] items-center dark:bg-Neutral-800 mb-6">
			<img
				src={isDarkMode ? '/images/logodarck.svg' : '/images/logo.svg'}
				alt="Logo"
			/>
			<button
				onClick={handleClick}
				className="bg-Neutral-100 size-[50px] grid place-content-center rounded-[30%] cursor-pointer hover:bg-Neutral-200 dark:bg-Neutral-200 dark:hover:bg-Neutral-700"
			>
				<img
					src={isDarkMode ? '/images/icon-sun.svg' : '/images/icon-moon.svg'}
					alt="Light Mode"
				/>
			</button>
		</div>
	);
};
