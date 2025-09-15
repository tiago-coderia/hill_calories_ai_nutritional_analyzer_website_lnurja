import { Leaf, Instagram, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-dark-green text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo and Social Media */}
        <div className="flex flex-col items-start space-y-4">
          <div className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-light-green" />
            <span className="text-xl font-bold">Hill Calories AI</span>
          </div>
          <p className="text-sm text-gray-300">
            Revolucione sua alimentação com inteligência artificial. Análise precisa de macronutrientes em segundos.
          </p>
          <div className="flex space-x-4">
            <a href="#" aria-label="Instagram" className="text-gray-300 hover:text-light-green transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Facebook" className="text-gray-300 hover:text-light-green transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" aria-label="YouTube" className="text-gray-300 hover:text-light-green transition-colors">
              <Youtube className="h-5 w-5" />
            </a>
            {/* Removed Whatsapp as it's not exported by lucide-react */}
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Links Úteis</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-300 hover:text-light-green transition-colors">About Us</a></li>
            <li><a href="#" className="text-gray-300 hover:text-light-green transition-colors">How It Works</a></li>
            <li><a href="#" className="text-gray-300 hover:text-light-green transition-colors">Pricing</a></li>
            <li><a href="#" className="text-gray-300 hover:text-light-green transition-colors">Blog</a></li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-300 hover:text-light-green transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="text-gray-300 hover:text-light-green transition-colors">Terms of Service</a></li>
            <li><a href="#" className="text-gray-300 hover:text-light-green transition-colors">Cookie Policy</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2">
            <li className="flex items-center space-x-2">
              <span className="text-gray-300">Email:</span>
              <a href="mailto:contact@hillcalories.ai" className="text-gray-300 hover:text-light-green transition-colors">contact@hillcalories.ai</a>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-gray-300">Phone:</span>
              <a href="tel:+11999999999" className="text-gray-300 hover:text-light-green transition-colors">(11) 99999-9999</a>
            </li>
            <li className="text-gray-300">Address: 123 Health St, Wellness City</li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
        © 2024 Hill Calories AI. All rights reserved.
      </div>
    </footer>
  );
}
