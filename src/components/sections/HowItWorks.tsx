import { Camera, Scan, BarChart2 } from 'lucide-react';

export function HowItWorks() {
  return (
    <section className="bg-white py-20 md:py-24 text-center text-text-dark">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4">Como Funciona</h2>
        <p className="text-lg text-gray-600 mb-16 max-w-2xl mx-auto">
          Três passos simples para descobrir tudo sobre sua refeição
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="relative mb-6">
              <div className="bg-light-green/20 rounded-full p-4 inline-flex items-center justify-center">
                <Camera className="h-10 w-10 text-light-green" />
              </div>
              <span className="absolute -top-2 -right-2 bg-light-green text-white text-xs font-bold px-2 py-1 rounded-full">01</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Capture ou Envie</h3>
            <p className="text-gray-600">
              Tire uma foto da sua refeição ou faça upload de uma imagem existente.
            </p>
          </div>

          <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="relative mb-6">
              <div className="bg-bluish-green/20 rounded-full p-4 inline-flex items-center justify-center">
                <Scan className="h-10 w-10 text-bluish-green" />
              </div>
              <span className="absolute -top-2 -right-2 bg-bluish-green text-white text-xs font-bold px-2 py-1 rounded-full">02</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Análise Instantânea</h3>
            <p className="text-gray-600">
              Nossa IA processa a imagem e identifica todos os alimentos presentes.
            </p>
          </div>

          <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="relative mb-6">
              <div className="bg-light-green/20 rounded-full p-4 inline-flex items-center justify-center">
                <BarChart2 className="h-10 w-10 text-light-green" />
              </div>
              <span className="absolute -top-2 -right-2 bg-light-green text-white text-xs font-bold px-2 py-1 rounded-full">03</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Receba os Macros</h3>
            <p className="text-gray-600">
              Obtenha informações detalhadas sobre proteínas, carboidratos e gorduras.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
