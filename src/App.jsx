import "./App.css";

function App() {
	return (
		<>
			<div className="flex items-center justify-center w-screen h-screen bg-amber-200">
				<div className="bg-blue-100 w-screen h-screen max-w-[3500px] max-h-[1969px] grid grid-cols-4 gap-4 sm:grid-cols-8 sm:gap-6 lg:grid-cols-12 lg:gap-5 p-4 sm:p-8 lg:p-6">
					{/* 4-column layout */}
					<div className="col-span-4 sm:col-span-5 lg:col-span-2 bg-red-300 p-4">
						Div 1
					</div>

					{/* 8-column layout */}
					<div className="hidden sm:block sm:col-span-3 lg:col-span-7 bg-green-300 p-4">
						Div 2
					</div>

					{/* 12-column layout */}
					<div className="hidden lg:block lg:col-span-3 bg-yellow-300 p-4">
						Div 3
					</div>
				</div>
			</div>
		</>
	);
}

export default App;
