// ============================================================
// 题库合并入口（浏览器加载顺序请保持：
//   questions-c-lang.js
//   -> questions-stm32-core.js -> questions-stm32-periph.js
//   -> questions-stm32-com.js -> questions-stm32-misc.js
//   -> questions-freertos.js -> questions.js）
// 总题库 306 题，13 个分类，题型：单选/判断/填空/程序找错
// ============================================================

const QUESTIONS = [
  ...QUESTIONS_C_LANG,      // 嵌入式 C 语言(24)
  ...QUESTIONS_STM32_CORE,   // STM32 基础与架构(28) + GPIO(30)
  ...QUESTIONS_STM32_PERIPH, // 中断(28) + 定时器(28)
  ...QUESTIONS_STM32_COM,    // 串口(15) + SPI/I2C(15) + ADC/DMA(30)
  ...QUESTIONS_STM32_MISC,   // 时钟/低功耗(20) + 其他(12)
  ...QUESTIONS_FREERTOS      // FreeRTOS 任务(30) + 同步(30) + 内存(16)
];

const QUESTION_CATEGORIES = [
  '嵌入式 C 语言',
  'STM32 基础与架构',
  'GPIO',
  '中断与 NVIC / EXTI',
  '定时器与 PWM',
  '串口通信',
  'SPI 与 I2C',
  'ADC 与 DMA',
  '时钟 / 复位 / 低功耗',
  '其他外设与杂项',
  'FreeRTOS 任务与调度',
  'FreeRTOS 同步与通信',
  'FreeRTOS 内存与移植'
];

// ---------- 校验辅助（供 Node 环境自检） ----------
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { QUESTIONS, QUESTION_CATEGORIES };
}
