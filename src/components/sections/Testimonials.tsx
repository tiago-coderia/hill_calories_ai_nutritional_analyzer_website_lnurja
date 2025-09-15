import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Maria Silva',
      title: 'Nutricionista',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      rating: 5,
      text: 'Incrível como a precisão é alta! Uso diariamente para acompanhar meus pacientes.',
      stats: '4.9 média de 2.847 avaliações',
    },
    {
      name: 'João Santos',
      title: 'Atleta',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      rating: 5,
      text: 'Revolucionou minha dieta. Agora sei exatamente o que estou comendo em cada refeição.',
      stats: '10.000+ usuários ativos',
    },
    {
      name: 'Ana Costa',
      title: 'Mãe de família',
      avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      rating: 5,
      text: 'Prático e fácil de usar. Meus filhos adoram fotografar a comida antes de comer!',
      stats: '50.000+ refeições analisadas',
    },
  ];

  return (
    <section className="bg-white py-20 md:py-24 text-center text-text-dark">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4">O Que Nossos Usuários Dizem</h2>
        <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
          Milhares de pessoas já transformaram sua relação com a alimentação
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center">
              <CardHeader className="flex flex-col items-center pb-4">
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
                <Avatar className="h-16 w-16 mb-3">
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback className="bg-light-green text-white text-xl font-bold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-lg font-semibold">{testimonial.name}</h3>
                <p className="text-sm text-gray-500">{testimonial.title}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-gray-400">{testimonial.stats}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
