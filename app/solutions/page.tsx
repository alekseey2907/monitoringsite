'use client'

import { motion } from 'framer-motion'
import { Factory, Building2, Wind, Zap, Package, Wrench } from 'lucide-react'

export default function Solutions() {
  const solutions = [
    {
      icon: <Factory className="w-12 h-12" />,
      title: 'Промышленное производство',
      description: 'Комплексный мониторинг станков, прессов, конвейеров и другого производственного оборудования.',
      features: [
        'Контроль температуры двигателей',
        'Анализ вибрации подшипников',
        'Предсказание износа деталей',
        'Интеграция с MES-системами'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Building2 className="w-12 h-12" />,
      title: 'Энергетика',
      description: 'Мониторинг турбин, генераторов, трансформаторов и другого энергетического оборудования.',
      features: [
        'Тепловизионный контроль',
        'Мониторинг электрических параметров',
        'Диагностика изоляции',
        'Контроль масла и охлаждения'
      ],
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: <Wind className="w-12 h-12" />,
      title: 'Вентиляция и HVAC',
      description: 'Системы мониторинга вентиляционного и климатического оборудования.',
      features: [
        'Контроль температуры и влажности',
        'Мониторинг производительности',
        'Диагностика фильтров',
        'Оптимизация энергопотребления'
      ],
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Электротехника',
      description: 'Мониторинг электродвигателей, насосов, компрессоров и электроприводов.',
      features: [
        'Анализ токов и напряжений',
        'Контроль температуры обмоток',
        'Вибродиагностика',
        'Предсказание поломок'
      ],
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: <Package className="w-12 h-12" />,
      title: 'Складское оборудование',
      description: 'Мониторинг подъемников, конвейеров, сортировочных систем и роботизированных комплексов.',
      features: [
        'Контроль нагрузок',
        'Мониторинг износа',
        'Диагностика механизмов',
        'Планирование ТО'
      ],
      color: 'from-purple-500 to-indigo-600'
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'Сервисное обслуживание',
      description: 'Инструменты для сервисных служб и подрядчиков по обслуживанию оборудования.',
      features: [
        'Удаленная диагностика',
        'История обслуживания',
        'Планирование работ',
        'Отчетность для клиентов'
      ],
      color: 'from-green-500 to-emerald-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Отраслевые решения
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Готовые решения для различных отраслей промышленности. Быстрая интеграция и настройка под ваши задачи.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2"
            >
              <div className={`bg-gradient-to-r ${solution.color} p-6 text-white`}>
                <div className="mb-4">
                  {solution.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  {solution.title}
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {solution.description}
                </p>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Возможности:
                </h4>
                <ul className="space-y-2">
                  {solution.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start space-x-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-1">✓</span>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">
            Нужно индивидуальное решение?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Мы разработаем систему мониторинга специально под ваши требования
          </p>
          <a 
            href="mailto:info@perenit.ru"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105"
          >
            Обсудить проект
          </a>
        </motion.div>
      </div>
    </div>
  )
}
