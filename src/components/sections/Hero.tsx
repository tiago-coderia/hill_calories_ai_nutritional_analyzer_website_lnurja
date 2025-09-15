import { Button } from '@/components/ui/button';
import { Sparkles, Gauge, Users, Clock } from 'lucide-react';

export function Hero() {
  return (
    <section className="gradient-bg text-white py-20 md:py-32 text-center">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center text-lg font-semibold mb-4">
          <Sparkles className="h-5 w-5 mr-2 text-yellow-300" />
          <span>AI Nutricional Avançada</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Descubra os <b className="text-white">Macronutrientes</b> da Sua Refeição
        </h1>
        <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto">
          Hill Calories AI é a tecnologia inovadora que simplifica o rastreamento da sua dieta.
          Envie uma foto e receba sua análise instantaneamente com precisão de IA.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16">
          <Button className="bg-white text-dark-green hover:bg-gray-100 text-lg px-8 py-6 rounded-full shadow-lg flex items-center space-x-2 transition-all duration-300">
            <Gauge className="h-5 w-5" />
            <span>Começar Análise</span>
          </Button>
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-dark-green text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300">
            Saiba Mais
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl flex flex-col items-center shadow-lg">
            <span className="text-4xl font-bold text-white">99.5%</span>
            <p className="text-sm text-gray-200 mt-2">Precisão</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl flex flex-col items-center shadow-lg">
            <span className="text-4xl font-bold text-white">3s</span>
            <p className="text-sm text-gray-200 mt-2">Análise Rápida</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl flex flex-col items-center shadow-lg">
            <span className="text-4xl font-bold text-white">10k+</span>
            <p className="text-sm text-gray-200 mt-2">Usuários Ativos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
