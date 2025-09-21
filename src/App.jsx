import { Header } from './components/header';
import { Filters } from './components/filters';
import { CardContainer } from './components/cardContainer';

function App() {
	return (
		<main className="light-mode dark:darck-mode min-h-screen flex flex-col items-center ">
			<section className="w-[343px] my-6 md:w-[672px] xl:w-[1170px]">
				<Header />
				<Filters />
				<CardContainer />
			</section>
		</main>
	);
}

export default App;
