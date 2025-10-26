import { Mail, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Image 
                src="/logo.jpg" 
                alt="Перенит Лого" 
                width={32} 
                height={32}
                className="rounded-lg"
              />
              <span className="font-bold text-xl text-white">
                Перенит
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Современная система предиктивного мониторинга для промышленного оборудования
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Навигация</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors">
                  Главная
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-blue-400 transition-colors">
                  Дашборд
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-blue-400 transition-colors">
                  Решения
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">
                  О нас
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-semibold text-white mb-4">Решения</h3>
            <ul className="space-y-2">
              <li className="hover:text-blue-400 transition-colors cursor-pointer">
                Мониторинг температуры
              </li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">
                Анализ вибрации
              </li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">
                Предиктивная аналитика
              </li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">
                Интеграция с SCADA
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <a href="mailto:info@perenit.ru" className="hover:text-blue-400 transition-colors">
                  info@perenit.ru
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <a href="tel:+79001234567" className="hover:text-blue-400 transition-colors">
                  +7 (900) 123-45-67
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-blue-400 mt-1" />
                <span className="text-sm">
                  Воронеж, ул. Пушкина, дом Колотушкина
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; 2025 Перенит. Все права защищены.</p>
          <p className="mt-2">Разработчики: Перегудов Алексей, Нитченко Анатолий</p>
        </div>
      </div>
    </footer>
  )
}
