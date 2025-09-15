import { Button } from '@/components/ui/button';
import { Menu, X, Leaf } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-dark-green text-white p-4 shadow-md">
      <nav className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-light-green" />
          <span className="text-xl font-bold">Hill Calories AI</span>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-6 items-center">
          <li><a href="#price" className="hover:text-light-green transition-colors">Price</a></li>
          <li><a href="#contact" className="hover:text-light-green transition-colors">Contact</a></li>
          <li>
            <Button variant="ghost" className="text-white hover:bg-white hover:text-dark-green transition-colors">
              Login
            </Button>
          </li>
          <li>
            <Button className="bg-light-green text-dark-green hover:bg-light-green/80 transition-colors">
              Register
            </Button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button variant="ghost" onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-dark-green py-4">
          <ul className="flex flex-col items-center space-y-4">
            <li><a href="#price" className="text-white hover:text-light-green transition-colors" onClick={() => setIsMenuOpen(false)}>Price</a></li>
            <li><a href="#contact" className="text-white hover:text-light-green transition-colors" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            <li>
              <Button variant="ghost" className="text-white hover:bg-white hover:text-dark-green w-full transition-colors" onClick={() => setIsMenuOpen(false)}>
                Login
              </Button>
            </li>
            <li>
              <Button className="bg-light-green text-dark-green hover:bg-light-green/80 w-full transition-colors" onClick={() => setIsMenuOpen(false)}>
                Register
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
