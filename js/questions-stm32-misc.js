// ============================================================
// STM32 题库 4：时钟/复位/低功耗 + 其他外设与杂项（共 32 题，中等难度）
// 变量名：QUESTIONS_STM32_MISC
// ============================================================

const QUESTIONS_STM32_MISC = [
  // ============ 时钟 / 复位 / 低功耗（20 题） ============
  {
    id: 'clock-01',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: '下列不属于 STM32F103 时钟源的是（ ）',
    options: ['HSE 外部高速晶振（4~16MHz）', 'HSI 内部高速 RC（8MHz）', 'LSE 外部低速晶振（32.768kHz）', 'PLL 锁相环'],
    answer: 'D',
    explanation: 'STM32 的时钟源是 HSE、HSI、LSE、LSI 四种；PLL 是倍频器而非时钟源，它基于 HSE 或 HSI 倍频产生高频的 SYSCLK。'
  },
  {
    id: 'clock-02',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: '关于 STM32 的低功耗模式，下列说法正确的是（ ）',
    options: [
      '睡眠模式：CPU 停止、外设继续运行，唤醒后从中断处继续执行',
      '停机模式：CPU 停止但 SRAM 内容会丢失',
      '待机模式：SRAM 内容保留',
      '三种模式功耗从低到高依次为：睡眠 < 停机 < 待机'
    ],
    answer: 'A',
    explanation: '睡眠（仅 CPU 停、外设继续，功耗最高）；停机（CPU 与外设时钟都停、SRAM 保留，靠 EXTI/RTC 唤醒）；待机（SRAM 与寄存器内容丢失，仅备份域供电，功耗最低，唤醒相当于复位）。'
  },
  {
    id: 'clock-03',
    category: '时钟 / 复位 / 低功耗',
    type: 'judge',
    question: 'STM32 的 IWDG（独立看门狗）由 LSI 低速内部时钟驱动，一旦启动无法用软件关闭，只能复位后重新初始化。',
    answer: '对',
    explanation: 'IWDG 使用独立的 LSI 时钟（约 40kHz），不依赖主时钟，主时钟故障时仍能计数复位；启动后不可被软件关闭，需周期性"喂狗"防止复位。WWDG 窗口看门狗则由 APB1 时钟驱动。'
  },
  {
    id: 'clock-04',
    category: '时钟 / 复位 / 低功耗',
    type: 'blank',
    question: 'STM32F103 使用 HSE = 8MHz、PLL 倍频系数为 9 时，SYSCLK 为 ___ MHz（填数字）。',
    answer: ['72', '72mhz', '72 mhz'],
    explanation: '8MHz × 9 = 72MHz，这是 F103 最典型的最高主频配置。'
  },
  {
    id: 'clock-05',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: 'SYSCLK（系统时钟）可以来自（ ）',
    options: ['HSE、HSI 或 PLL 输出', '只能来自 PLL', '只能来自 LSI', '只能来自外部引脚'],
    answer: 'A',
    explanation: 'SYSCLK 可选择 HSE、HSI 或 PLL 作为来源；通常用 HSI 启动，再切到 HSE+PLL 得到 72MHz。'
  },
  {
    id: 'clock-06',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: 'STM32 的时钟树中，AHB、APB1、APB2 的关系是（ ）',
    options: [
      'SYSCLK 经 AHB 预分频得到 AHB 时钟，再分别分频得到 APB1（低速）和 APB2（高速）',
      'APB1 和 APB2 是独立的时钟源',
      'AHB 由 APB1 分频得到',
      '三者互不相关'
    ],
    answer: 'A',
    explanation: '时钟树：SYSCLK → AHB 分频 → APB1/APB2 分频。APB1 最高 36MHz（低速外设），APB2 最高 72MHz（高速外设）。'
  },
  {
    id: 'clock-07',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: '开启时钟安全系统（CSS）后，如果 HSE 晶振失效，系统会（ ）',
    options: [
      '自动切换到 HSI 作为系统时钟源并触发 CSS 中断',
      '立即死机',
      '切换到 LSI',
      '继续使用失效的 HSE'
    ],
    answer: 'A',
    explanation: 'CSS 检测到 HSE 失效时自动把 SYSCLK 切换到 HSI（8MHz），并产生 NMI 中断通知软件处理，避免系统因晶振停振而瘫痪。'
  },
  {
    id: 'clock-08',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: 'LSI（内部低速 RC）的典型频率和用途是（ ）',
    options: [
      '约 40kHz，用于独立看门狗 IWDG（和部分 RTC）',
      '8MHz，用于系统主时钟',
      '32.768kHz，用于 RTC 精确计时',
      '72MHz，用于 PLL'
    ],
    answer: 'A',
    explanation: 'LSI 约 40kHz（F1），专供 IWDG 使用，也可给 RTC 做低精度时钟源；LSE 才是 32.768kHz 外部低速晶振。'
  },
  {
    id: 'clock-09',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: 'RTC（实时时钟）最常用的时钟源是（ ）',
    options: ['LSE 外部 32.768kHz 晶振', 'PLL 输出', 'APB2 时钟', 'SysTick'],
    answer: 'A',
    explanation: 'RTC 常用 LSE 32.768kHz 晶振（2^15 分频得 1Hz），断电后由 VBAT 供电仍可走时；也可用 LSI 或 HSE 分频。'
  },
  {
    id: 'clock-10',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: '从睡眠模式唤醒后，程序（ ）',
    options: [
      '从被中断的指令处继续执行（醒来即回到睡眠指令之后）',
      '从头开始执行 main',
      '必须重新配置所有外设',
      '自动进入待机模式'
    ],
    answer: 'A',
    explanation: '睡眠模式只是暂停 CPU，寄存器内容保留，唤醒后从睡眠指令的下一条继续执行（或在中断返回点继续），不需要重新初始化。'
  },
  {
    id: 'clock-11',
    category: '时钟 / 复位 / 低功耗',
    type: 'judge',
    question: '停机（STOP）模式下 SRAM 内容保持不变，可被 EXTI 外部中断唤醒。',
    answer: '对',
    explanation: '停机模式关闭 CPU 和所有外设时钟，但 SRAM 和寄存器内容保留（1.8V 域供电），EXTI/RTC 等可唤醒，唤醒后继续执行。'
  },
  {
    id: 'clock-12',
    category: '时钟 / 复位 / 低功耗',
    type: 'judge',
    question: '从待机（STANDBY）模式唤醒相当于一次系统复位，代码从头开始执行。',
    answer: '对',
    explanation: '待机模式会丢失 SRAM/寄存器内容，唤醒（WKUP 引脚、RTC 闹钟或 NRST）后从复位向量重新启动，因此进入待机前需保存重要数据。'
  },
  {
    id: 'clock-13',
    category: '时钟 / 复位 / 低功耗',
    type: 'blank',
    question: 'STM32 常用的外部高速晶振 HSE 频率是 ___ MHz（填数字）。',
    answer: ['8', '8mhz', '8 mhz'],
    explanation: 'F1 开发板常用 8MHz 外部晶振，经 PLL ×9 得到 72MHz 主频。'
  },
  {
    id: 'clock-14',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: '复位源不包括（ ）',
    options: ['上电复位（POR）', '外部 NRST 引脚复位', '看门狗复位', 'DMA 传输完成复位'],
    answer: 'D',
    explanation: '复位源有上电复位、NRST 引脚复位、IWDG/WWDG 看门狗复位、软件复位（NVIC_SystemReset）等；DMA 传输完成只会产生中断，不会复位芯片。'
  },
  {
    id: 'clock-15',
    category: '时钟 / 复位 / 低功耗',
    type: 'judge',
    question: 'STM32 的大部分外设时钟默认是关闭的，使用前必须通过 RCC 使能，这样有助于降低功耗。',
    answer: '对',
    explanation: '复位后绝大多数外设时钟被关闭（省电），使用前需 RCC_APBxPeriphClockCmd 使能。这也是"外设不工作"最常见的原因。'
  },
  {
    id: 'clock-16',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: '三种低功耗模式功耗从高到低排列正确的是（ ）',
    options: ['睡眠 > 停机 > 待机', '待机 > 停机 > 睡眠', '停机 > 睡眠 > 待机', '三者一样'],
    answer: 'A',
    explanation: '睡眠仅停 CPU（功耗最高）；停机停所有时钟但保留 SRAM（中间）；待机几乎全部断电、仅保留备份域（最低）。'
  },
  {
    id: 'clock-17',
    category: '时钟 / 复位 / 低功耗',
    type: 'judge',
    question: '窗口看门狗（WWDG）由 APB1 时钟驱动，喂狗时间必须在窗口内，过早或过晚都会复位。',
    answer: '对',
    explanation: 'WWDG 使用 APB1 时钟（可预分频），有"窗口"机制：只能在窗口期喂狗，太早（窗口未开）或太晚（计数器到 0）都会触发复位，比 IWDG 更严格。'
  },
  {
    id: 'clock-18',
    category: '时钟 / 复位 / 低功耗',
    type: 'blank',
    question: 'RTC 的时钟源可以选 LSE、LSI 或 ___ 分频（填三个字母）。',
    answer: ['hse'],
    explanation: 'RTC 时钟源三选一：LSE（32.768kHz，最常用）、LSI（约 40kHz）、HSE 分频（如 8MHz/128）。'
  },
  {
    id: 'clock-19',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: 'PLL 的输入时钟源可以是（ ）',
    options: ['HSE 或 HSI', '只能 LSE', '只能外部引脚直接输入', '任意低频信号'],
    answer: 'A',
    explanation: 'PLL 输入可选 HSE（常用）或 HSI（HSE 失效时兜底），经倍频系数得到高频时钟（如 8MHz×9=72MHz）。'
  },
  {
    id: 'clock-20',
    category: '时钟 / 复位 / 低功耗',
    type: 'single',
    question: '修改 PLL 配置（倍频系数）时，正确的流程是（ ）',
    options: [
      '先关闭 PLL，配置后再开启，等待 PLL 锁定，再切换 SYSCLK 源',
      '直接修改即可生效',
      '先切到待机模式',
      '需要重启单片机'
    ],
    answer: 'A',
    explanation: '标准库流程：RCC_PLLCmd(DISABLE) → 配置 PLL 源与倍频 → RCC_PLLCmd(ENABLE) → 等待 PLLRDY → 切换 SYSCLK 并等待 SWS。'
  },

  // ============ 其他外设与杂项（12 题） ============
  {
    id: 'misc-01',
    category: '其他外设与杂项',
    type: 'single',
    question: '独立看门狗 IWDG 的"喂狗"操作是（ ）',
    options: [
      '向 IWDG 的重装载寄存器写入数值（IWDG_ReloadCounter）',
      '关闭 LSI 时钟',
      '复位主程序',
      '清除 NVIC 标志'
    ],
    answer: 'A',
    explanation: '喂狗 = 重装载计数器，把 IWDG 计数器重置为初值，防止计数到 0 触发复位；主程序定期喂狗表示"系统还活着"。'
  },
  {
    id: 'misc-02',
    category: '其他外设与杂项',
    type: 'single',
    question: '关于 RTC 和备份寄存器（BKP），下列说法正确的是（ ）',
    options: [
      '主电源断电后，由 VBAT 供电，RTC 走时和备份寄存器内容仍可保持',
      '掉电后一切数据都会丢失',
      'RTC 必须用外部晶振',
      'BKP 寄存器不能读写'
    ],
    answer: 'A',
    explanation: 'RTC 和 BKP 在备份域内，由 VBAT 引脚（接电池/电容）供电，主电源断电时仍能走时并保持备份数据。'
  },
  {
    id: 'misc-03',
    category: '其他外设与杂项',
    type: 'single',
    question: 'STM32 的 CRC 外设主要用途是（ ）',
    options: [
      '硬件计算 CRC 校验值，用于通信数据校验等',
      '加密存储程序',
      '压缩数据',
      '随机数生成'
    ],
    answer: 'A',
    explanation: 'CRC 外设可硬件快速计算 CRC32（多项式 0x4C11DB7），常用于通信协议校验、固件校验，比软件计算快。'
  },
  {
    id: 'misc-04',
    category: '其他外设与杂项',
    type: 'single',
    question: 'DAC（数模转换）外设的作用是（ ）',
    options: [
      '把数字量转换成模拟电压输出',
      '把模拟电压转换成数字量',
      '产生 PWM',
      '检测电流'
    ],
    answer: 'A',
    explanation: 'DAC 是 ADC 的逆过程：输出与数字值成比例的模拟电压（F1 部分型号内置 12 位 DAC），常用于音频、信号发生等。'
  },
  {
    id: 'misc-05',
    category: '其他外设与杂项',
    type: 'single',
    question: '对 STM32 内部 Flash 进行编程（写数据）之前，必须先（ ）',
    options: [
      '解锁 Flash（FLASH_Unlock）并擦除目标扇区/页',
      '关闭所有中断',
      '使能 DMA',
      '复位芯片'
    ],
    answer: 'A',
    explanation: 'Flash 写入流程：解锁 → 擦除（Flash 只能把 1 写成 0，写入前必须擦成全 1）→ 按字/半字写入 → 锁定。'
  },
  {
    id: 'misc-06',
    category: '其他外设与杂项',
    type: 'judge',
    question: 'STM32 内部 Flash 擦除以页（扇区）为单位，写入以半字或字为单位。',
    answer: '对',
    explanation: 'Flash 物理特性决定：只能整页擦除（写 0 后无法单独恢复 1），写入时按半字/字编程。'
  },
  {
    id: 'misc-07',
    category: '其他外设与杂项',
    type: 'blank',
    question: 'RTC 常用的外部低速晶振频率是 ___ kHz（填数字）。',
    answer: ['32768', '32.768', '32.768khz'],
    explanation: '32.768kHz = 2^15 Hz，经 15 级二分频正好得到 1Hz 秒脉冲，是 RTC 的标准晶振频率。'
  },
  {
    id: 'misc-08',
    category: '其他外设与杂项',
    type: 'single',
    question: '主电源掉电时，备份寄存器（BKP）内容由谁维持（ ）',
    options: ['VBAT 引脚供电（接电池或电容）', 'Flash 供电', 'SRAM 供电', '无法保持'],
    answer: 'A',
    explanation: '备份域（BKP+RTC）由 VBAT 供电，设计上 VBAT 接电池或大电容，掉电后数据不丢失。'
  },
  {
    id: 'misc-09',
    category: '其他外设与杂项',
    type: 'single',
    question: 'STM32 系统存储器（BootLoader）模式默认使用哪个外设进行串口下载（ ）',
    options: ['USART1（通常 PA9/PA10）', 'SPI1', 'I2C1', 'USB 一定可用'],
    answer: 'A',
    explanation: 'F1 内置 BootLoader 主要支持 USART1（部分型号还支持 USART2/3、CAN、USB），配合上位机软件即可串口下载程序。'
  },
  {
    id: 'misc-10',
    category: '其他外设与杂项',
    type: 'judge',
    question: '软件复位可以通过 NVIC_SystemReset() 实现。',
    answer: '对',
    explanation: 'CMSIS 提供 NVIC_SystemReset()（写 AIRCR 寄存器的 SYSRESETREQ 位）实现系统软复位，常用于 OTA 升级后重启等场景。'
  },
  {
    id: 'misc-11',
    category: '其他外设与杂项',
    type: 'single',
    question: 'F1 中通过 AFIO 的"重映射（Remap）"可以（ ）',
    options: [
      '把外设引脚换到其他 GPIO（如 USART1 重映射到 PB6/PB7）',
      '提高 CPU 主频',
      '改变 Flash 容量',
      '把外设移出总线'
    ],
    answer: 'A',
    explanation: '重映射功能允许把复用外设引脚映射到备用引脚组，方便 PCB 布线；F4 系列改用 SYSCFG 的 MUX 配置。'
  },
  {
    id: 'misc-12',
    category: '其他外设与杂项',
    type: 'single',
    question: 'STM32 片内温度传感器（Temperature Sensor）的输出通过（ ）读取',
    options: ['ADC 的一个内部通道', 'DAC 输出', 'GPIO 数字输入', 'USART'],
    answer: 'A',
    explanation: 'F1 片内温度传感器连接到 ADC 的通道 16（内部通道），通过 ADC 采样再换算成温度，精度一般（±几度），适合粗略测温。'
  }
];
