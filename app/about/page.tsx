'use client'

import { motion } from 'framer-motion'
import { Users, Award, Target, Briefcase, Shield, Rocket } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-4">О компании Перенит</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Мы создаем технологии, которые помогают промышленным предприятиям работать эффективнее и безопаснее
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl"
            >
              <Target className="w-12 h-12 text-blue-600 mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Наша миссия
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Сделать предиктивный мониторинг доступным для каждого производственного предприятия. 
                Мы верим, что современные технологии должны быть простыми в использовании и доступными по цене.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl"
            >
              <Rocket className="w-12 h-12 text-blue-600 mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Наше видение
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Мир, где незапланированные простои оборудования — это редкость, а каждое предприятие 
                может предвидеть и предотвращать поломки до их возникновения.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Наши ценности
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="w-10 h-10" />,
                title: 'Надежность',
                description: 'Мы гарантируем стабильную работу наших систем 24/7 и берем на себя ответственность за каждое решение.'
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: 'Клиентоориентированность',
                description: 'Успех наших клиентов — наш главный приоритет. Мы всегда на связи и готовы помочь.'
              },
              {
                icon: <Award className="w-10 h-10" />,
                title: 'Качество',
                description: 'Мы используем только проверенные технологии и постоянно совершенствуем наши продукты.'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-slate-700 rounded-xl p-6 text-center"
              >
                <div className="text-blue-600 dark:text-blue-400 flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Команда разработки
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Профессионалы с опытом в промышленной автоматизации
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {[
              { 
                name: 'Перегудов Алексей',
                role: 'Ведущий разработчик',
                description: 'Специалист по системам мониторинга и аналитике данных'
              },
              { 
                name: 'Нитченко Анатолий',
                role: 'Ведущий разработчик',
                description: 'Эксперт по промышленной автоматизации и интеграции систем'
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {member.name.split(' ')[0][0]}{member.name.split(' ')[1][0]}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: '2', label: 'Разработчика' },
              { value: '5 лет', label: 'Опыт команды' },
              { value: '100%', label: 'Качество кода' },
              { value: '24/7', label: 'Поддержка' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-8 text-center text-white shadow-lg"
              >
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Наша экспертиза
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Промышленная автоматизация',
              'Предиктивная аналитика',
              'Вибродиагностика',
              'Тепловизионный контроль',
              'Интеграция с SCADA',
              'Машинное обучение',
              'IoT и промышленный интернет вещей',
              'Обработка больших данных',
              'Облачные технологии'
            ].map((expertise, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 text-center"
              >
                <Briefcase className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                <p className="text-gray-900 dark:text-white font-semibold">
                  {expertise}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">
              Хотите работать с нами?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Свяжитесь с нами для обсуждения вашего проекта
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:info@perenit.ru"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
              >
                Написать письмо
              </a>
              <a 
                href="tel:+79001234567"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all"
              >
                Позвонить
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
