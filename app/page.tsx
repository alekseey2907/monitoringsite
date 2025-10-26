'use client'

import { motion } from 'framer-motion'
import { Activity, TrendingUp, Shield, Zap, ThermometerSun, Waves } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Предиктивный Мониторинг
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-blue-100">
              Система контроля температуры и вибрации
            </p>
            <p className="text-lg md:text-xl mb-8 text-blue-200 max-w-3xl mx-auto">
              Предотвращайте поломки до их возникновения. Мониторинг в реальном времени, интеллектуальная аналитика и автоматические оповещения.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/dashboard"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105"
              >
                Демо-дашборд
              </Link>
              <a 
                href="mailto:info@perenit.ru"
                className="px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold text-lg hover:bg-blue-400 transition-all border-2 border-white/30"
              >
                Связаться с нами
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Возможности системы
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Полный контроль состояния вашего оборудования
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <ThermometerSun className="w-12 h-12" />,
                title: 'Мониторинг температуры',
                description: 'Непрерывный контроль температурных показателей с точностью до 0.1°C. Настраиваемые пороги и мгновенные оповещения.'
              },
              {
                icon: <Waves className="w-12 h-12" />,
                title: 'Анализ вибрации',
                description: 'Многомерный анализ вибрационных характеристик. Выявление дисбалансов, разбалансировки и износа подшипников.'
              },
              {
                icon: <Activity className="w-12 h-12" />,
                title: 'Реальное время',
                description: 'Данные обновляются каждую секунду. Мгновенное реагирование на изменения параметров оборудования.'
              },
              {
                icon: <TrendingUp className="w-12 h-12" />,
                title: 'Прогнозная аналитика',
                description: 'AI-алгоритмы предсказывают возможные поломки за 7-14 дней до их возникновения.'
              },
              {
                icon: <Shield className="w-12 h-12" />,
                title: 'Надежность',
                description: 'Система работает 24/7 с гарантией uptime 99.9%. Резервирование каналов связи и автономное питание.'
              },
              {
                icon: <Zap className="w-12 h-12" />,
                title: 'Быстрая интеграция',
                description: 'Установка за 1 день. Совместимость с любым промышленным оборудованием через стандартные протоколы.'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                <div className="text-blue-600 dark:text-blue-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'Установленных систем' },
              { value: '99.9%', label: 'Надежность' },
              { value: '89%', label: 'Предотвращено аварий' },
              { value: '24/7', label: 'Техподдержка' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-200 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Преимущества для вашего бизнеса
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Снижение расходов на 40%</h3>
                    <p className="text-gray-600 dark:text-gray-300">Предотвращение незапланированных простоев и дорогостоящего аварийного ремонта.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Увеличение срока службы</h3>
                    <p className="text-gray-600 dark:text-gray-300">Оборудование работает в оптимальном режиме, что продлевает его эксплуатацию на 25-30%.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Планирование обслуживания</h3>
                    <p className="text-gray-600 dark:text-gray-300">Заблаговременное планирование ТО и закупки запчастей на основе реальных данных.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Безопасность производства</h3>
                    <p className="text-gray-600 dark:text-gray-300">Минимизация рисков аварийных ситуаций и повышение безопасности персонала.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-700 dark:to-slate-600 rounded-2xl p-8 shadow-2xl">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
                    <span className="font-semibold text-gray-900 dark:text-white">Экономия за год</span>
                    <span className="text-2xl font-bold text-green-600">+2.5M ₽</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
                    <span className="font-semibold text-gray-900 dark:text-white">Предотвращено простоев</span>
                    <span className="text-2xl font-bold text-blue-600">234 ч</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
                    <span className="font-semibold text-gray-900 dark:text-white">ROI</span>
                    <span className="text-2xl font-bold text-purple-600">320%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Готовы начать?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Получите бесплатную консультацию и демонстрацию системы
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/dashboard"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105"
              >
                Смотреть демо
              </Link>
              <a 
                href="mailto:info@perenit.ru"
                className="px-8 py-4 bg-transparent text-white rounded-lg font-semibold text-lg hover:bg-white/10 transition-all border-2 border-white"
              >
                Связаться с нами
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
