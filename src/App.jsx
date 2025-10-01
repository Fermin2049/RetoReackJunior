import { useState } from 'react';
import data from '../data.json';
import { Header } from './components/header';
import { Filters } from './components/filters';
import { CardContainer } from './components/cardContainer';

function App() {
	const [filter, setFilter] = useState('all');
	const [cards, setCards] = useState(data);

	return (
		<main className="light-mode dark:darck-mode min-h-screen flex flex-col items-center ">
			<section className="w-[343px] my-6 md:w-[672px] xl:w-[1170px]">
				<Header />
				<Filters filter={filter} setFilter={setFilter} />
				<CardContainer filter={filter} cards={cards} setCards={setCards} />
			</section>
		</main>
	);
}

export default App;
