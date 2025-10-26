'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { ThermometerSun, Waves, AlertTriangle, CheckCircle, TrendingUp, Activity } from 'lucide-react'

// Генерация случайных данных для демонстрации
const generateData = (baseValue: number, variance: number, length: number = 20) => {
  const data = []
  let time = Date.now() - length * 1000
  
  for (let i = 0; i < length; i++) {
    data.push({
      time: new Date(time).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      value: baseValue + (Math.random() - 0.5) * variance,
      timestamp: time
    })
    time += 1000
  }
  
  return data
}

export default function Dashboard() {
  const [tempData, setTempData] = useState(generateData(75, 10))
  const [vibrationData, setVibrationData] = useState(generateData(2.5, 1))
  const [currentTemp, setCurrentTemp] = useState(75)
  const [currentVibration, setCurrentVibration] = useState(2.5)
  const [alerts, setAlerts] = useState<Array<{id: number, type: string, message: string, time: string}>>([])

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now()
      const timeStr = new Date(now).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      
      // Обновление температуры
      const newTemp = 75 + (Math.random() - 0.5) * 10
      setCurrentTemp(newTemp)
      setTempData(prev => {
        const newData = [...prev.slice(1), {
          time: timeStr,
          value: newTemp,
          timestamp: now
        }]
        return newData
      })
      
      // Обновление вибрации
      const newVib = 2.5 + (Math.random() - 0.5) * 1
      setCurrentVibration(newVib)
      setVibrationData(prev => {
        const newData = [...prev.slice(1), {
          time: timeStr,
          value: newVib,
          timestamp: now
        }]
        return newData
      })

      // Генерация случайных алертов
      if (Math.random() > 0.95) {
        const alertTypes = [
          { type: 'warning', message: 'Повышенная температура на датчике #3' },
          { type: 'info', message: 'Плановое обслуживание через 3 дня' },
          { type: 'success', message: 'Система работает в штатном режиме' }
        ]
        const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)]
        setAlerts(prev => [{
          id: Date.now(),
          type: alert.type,
          message: alert.message,
          time: timeStr
        }, ...prev.slice(0, 4)])
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const tempStatus = currentTemp > 80 ? 'danger' : currentTemp > 75 ? 'warning' : 'normal'
  const vibStatus = currentVibration > 3 ? 'danger' : currentVibration > 2.5 ? 'warning' : 'normal'

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Дашборд мониторинга
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Данные обновляются в реальном времени
          </p>
        </motion.div>

        {/* Status Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <ThermometerSun className="w-10 h-10 text-orange-500" />
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                tempStatus === 'danger' ? 'bg-red-100 text-red-700' :
                tempStatus === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {tempStatus === 'danger' ? 'Критично' : tempStatus === 'warning' ? 'Внимание' : 'Норма'}
              </span>
            </div>
            <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-1">Температура</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {currentTemp.toFixed(1)}°C
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <Waves className="w-10 h-10 text-blue-500" />
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                vibStatus === 'danger' ? 'bg-red-100 text-red-700' :
                vibStatus === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {vibStatus === 'danger' ? 'Критично' : vibStatus === 'warning' ? 'Внимание' : 'Норма'}
              </span>
            </div>
            <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-1">Вибрация</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {currentVibration.toFixed(2)} мм/с
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <Activity className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-1">Активные датчики</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              12/12
            </p>
            <p className="text-sm text-green-600 dark:text-green-400 mt-2">
              Все системы в норме
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-10 h-10 text-purple-500" />
            </div>
            <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-1">Время работы</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              99.8%
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              За последние 30 дней
            </p>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Temperature Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                График температуры
              </h3>
              <ThermometerSun className="w-6 h-6 text-orange-500" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={tempData}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 12 }}
                  interval="preserveStartEnd"
                />
                <YAxis 
                  domain={[60, 90]}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#f97316" 
                  fillOpacity={1} 
                  fill="url(#colorTemp)"
                  name="Температура (°C)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Vibration Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                График вибрации
              </h3>
              <Waves className="w-6 h-6 text-blue-500" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={vibrationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 12 }}
                  interval="preserveStartEnd"
                />
                <YAxis 
                  domain={[1, 4]}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={false}
                  name="Вибрация (мм/с)"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Последние события
          </h3>
          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-gray-900 dark:text-white font-semibold">Нет активных событий</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Все системы работают в штатном режиме</p>
                </div>
              </div>
            ) : (
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-center space-x-3 p-4 rounded-lg ${
                    alert.type === 'warning' ? 'bg-yellow-50 dark:bg-yellow-900/20' :
                    alert.type === 'success' ? 'bg-green-50 dark:bg-green-900/20' :
                    'bg-blue-50 dark:bg-blue-900/20'
                  }`}
                >
                  {alert.type === 'warning' ? (
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  ) : alert.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <Activity className="w-5 h-5 text-blue-600" />
                  )}
                  <div className="flex-1">
                    <p className="text-gray-900 dark:text-white font-semibold">{alert.message}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{alert.time}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
