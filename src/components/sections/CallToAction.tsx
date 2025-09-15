import { Button } from '@/components/ui/button';
import { CheckCircle, Zap, Clock } from 'lucide-react';

export function CallToAction() {
  return (
    <section className="gradient-bg text-white py-20 md:py-32 text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
          Pronto para Descobrir Mais?
        </h2>
        <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto">
          Transforme sua relação com a alimentação. Descubra os macronutrientes de cada refeição com precisão científica.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
          <Button className="bg-white text-dark-green hover:bg-gray-100 text-lg px-8 py-6 rounded-full shadow-lg flex items-center space-x-2 transition-all duration-300">
            <span>Envie Sua Foto</span>
            <Zap className="h-5 w-5 ml-2" />
          </Button>
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-dark-green text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300">
            Descobrir Agora!
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm text-gray-100">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-white" />
            <span>Gratuito para testar</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-white" />
            <span>Sem cadastro necessário</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-white" />
            <span>Resultados instantâneos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
