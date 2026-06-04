import Encabezado from './components/encabezado'
import Information from './components/infomation'
import Footer from './components/footer'

const App = () => {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col justify-between antialiased">
      <div className="container mx-auto px-4 py-12 max-w-5xl flex-grow space-y-16">
        <Encabezado />

        <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Information />
          <Information />
          <Information />
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;