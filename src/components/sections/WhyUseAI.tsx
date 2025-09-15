import { Zap, CheckCircle, Smartphone, Heart } from 'lucide-react';

export function WhyUseAI() {
  return (
    <section className="bg-white py-20 md:py-24 text-center text-text-dark">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4">Por que usar o Hill Calories AI?</h2>
        <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
          Tecnologia avançada para te ajudar a tomar decisões mais inteligentes sobre sua alimentação
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="bg-light-green/20 rounded-full p-3 mb-4 inline-flex items-center justify-center">
              <Zap className="h-8 w-8 text-light-green" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Cutting-edge technology</h3>
            <p className="text-gray-600 text-sm">
              Utilizamos os algoritmos de IA mais recentes para uma análise precisa.
            </p>
          </div>

          <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="bg-bluish-green/20 rounded-full p-3 mb-4 inline-flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-bluish-green" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Precisão nos Resultados</h3>
            <p className="text-gray-600 text-sm">
              99.5% de precisão com base em milhares de alimentos mapeados.
            </p>
          </div>

          <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="bg-light-green/20 rounded-full p-3 mb-4 inline-flex items-center justify-center">
              <Smartphone className="h-8 w-8 text-light-green" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Fácil de Usar</h3>
            <p className="text-gray-600 text-sm">
              Interface intuitiva, basta fotografar e receber a análise.
            </p>
          </div>

          <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="bg-bluish-green/20 rounded-full p-3 mb-4 inline-flex items-center justify-center">
              <Heart className="h-8 w-8 text-bluish-green" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Dicas Nutricionais</h3>
            <p className="text-gray-600 text-sm">
              Receba sugestões personalizadas para melhorar sua alimentação.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
