// ============================================================
// STM32 题库 2：中断与 NVIC/EXTI + 定时器与 PWM（共 56 题，中等难度）
// 变量名：QUESTIONS_STM32_PERIPH
// ============================================================

const QUESTIONS_STM32_PERIPH = [
  // ============ 中断与 NVIC / EXTI（28 题） ============
  {
    id: 'irq-01',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '关于 STM32F103 中断优先级的抢占优先级与子优先级，下列说法正确的是（ ）',
    options: [
      '抢占优先级数值越大，抢占能力越强',
      '抢占优先级相同时，子优先级数值小的先被响应',
      '抢占优先级相同的两个中断可以互相打断',
      '子优先级只能取 0'
    ],
    answer: 'B',
    explanation: 'Cortex-M3 中数值越小优先级越高。抢占优先级不同时可相互抢占；抢占优先级相同则不能互相抢占，按子优先级（数值小优先）排队；若两者都相同，中断编号小的先响应。'
  },
  {
    id: 'irq-02',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '关于 EXTI 外部中断，下列说法正确的是（ ）',
    options: [
      'PA0 和 PB0 可以同时映射到 EXTI0 触发',
      '同一时刻 EXTI0 只能由 PA0~PG0 中的某一个引脚触发',
      'EXTI 中断线数量与芯片引脚数量相同',
      'EXTI 不需要使能任何时钟'
    ],
    answer: 'B',
    explanation: 'STM32F103 有 EXTI0~EXTI15 共 16 条外部中断线，每条线对应一组引脚（如 EXTI0 对应 PA0、PB0、PC0…PG0），但同一时刻只能通过 AFIO（F1）/ SYSCFG（F4）把其中一个引脚映射到该线。EXTI 挂载在 APB2 总线上，使用前需使能时钟。'
  },
  {
    id: 'irq-03',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '在中断服务函数（ISR）中，下列做法最合理的是（ ）',
    options: [
      'ISR 尽量短小：只置标志位/保存数据并清除中断标志，耗时处理放到主循环或任务中',
      '在 ISR 中调用 printf 打印调试信息',
      '在 ISR 中使用 while 循环等待数据就绪',
      '在 ISR 中调用 vTaskDelay 做延时'
    ],
    answer: 'A',
    explanation: 'ISR 应快速进出：只做必要的标志置位、数据保存和中断标志清除，其余处理放主程序。在 ISR 中调用 printf、忙等待、阻塞延时会长时间屏蔽其他中断、破坏实时性。'
  },
  {
    id: 'irq-04',
    category: '中断与 NVIC / EXTI',
    type: 'judge',
    question: 'SysTick 是 Cortex-M3 内核自带的 24 位递减计数器，常作为操作系统（FreeRTOS）的节拍（Tick）时钟。',
    answer: '对',
    explanation: 'SysTick 为 24 位递减计数器，计数到 0 时触发异常。FreeRTOS 在 Cortex-M 上的移植默认用 SysTick 产生系统节拍（configTICK_RATE_HZ 通常 1000，即 1ms 中断一次）。'
  },
  {
    id: 'irq-05',
    category: '中断与 NVIC / EXTI',
    type: 'blank',
    question: '调用 NVIC_PriorityGroupConfig(NVIC_PriorityGroup_2) 后，抢占优先级占 ___ 位、子优先级占 2 位（填数字）。',
    answer: ['2'],
    explanation: 'F1 的 NVIC 优先级寄存器共 4 位，由分组决定划分：分组 0~4 的抢占优先级位数依次为 0、1、2、3、4。Group_2 即 2 位抢占 + 2 位子优先级。'
  },
  {
    id: 'irq-06',
    category: '中断与 NVIC / EXTI',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `// 按键触发 EXTI0 中断，希望 LED（PC13，低有效）闪烁 10 次
void EXTI0_IRQHandler(void)
{
    uint8_t i;
    for (i = 0; i < 10; i++)
    {
        GPIO_ResetBits(GPIOC, GPIO_Pin_13);  // LED 点亮
        Delay_ms(100);                        // 100ms 延时
        GPIO_SetBits(GPIOC, GPIO_Pin_13);     // LED 熄灭
        Delay_ms(100);
    }
    EXTI_ClearITPendingBit(EXTI_Line0);
}`,
    options: [
      '中断服务函数中执行了约 2 秒的延时操作，会长时间阻塞主程序和其他中断',
      '忘记清除 EXTI 中断标志位',
      '中断服务函数中不允许操作 GPIO',
      '代码没有问题'
    ],
    answer: 'A',
    explanation: 'ISR 必须短小、快速退出。在 ISR 内调用 Delay_ms 共约 2 秒，期间主循环以及同级/低优先级中断全部无法执行，实时性被严重破坏。正确做法：ISR 中只置标志位（或发送消息到队列），LED 闪烁逻辑放到主循环或任务中。'
  },
  {
    id: 'irq-07',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: 'NVIC_PriorityGroup_2 表示（ ）',
    options: [
      '2 位抢占优先级 + 2 位子优先级',
      '2 位抢占优先级 + 1 位子优先级',
      '4 位抢占优先级',
      '抢占优先级和子优先级各 4 位'
    ],
    answer: 'A',
    explanation: 'F1 优先级寄存器共 4 位，Group_2 即 2 位抢占（可表达 0~3 级）+ 2 位子优先级。分组越靠前，抢占级数越少。'
  },
  {
    id: 'irq-08',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '两个中断的抢占优先级相同、同时挂起，CPU 按什么顺序响应（ ）',
    options: [
      '子优先级数值小的先响应，再相同则中断编号小的先响应',
      '子优先级数值大的先响应',
      '后触发的中断先响应',
      '随机响应'
    ],
    answer: 'A',
    explanation: '抢占优先级相同的中断不能互相打断，按子优先级排队（数值小优先）；子优先级也相同则中断编号（IRQn）小的先执行。'
  },
  {
    id: 'irq-09',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: 'F1 中，EXTI0 可以连接到（ ）',
    options: [
      'PA0、PB0、PC0…PG0 中的某一个（通过 AFIO 选择）',
      'PA0 到 PA15 全部引脚',
      '只能连接 PA0',
      '任意一个 GPIO 引脚'
    ],
    answer: 'A',
    explanation: 'EXTI 线 0~15 对应每组端口的 Pin0~15，如 EXTI0 对应 PA0/PB0/PC0…PG0，通过 GPIO_EXTILineConfig 选择其中一个映射。'
  },
  {
    id: 'irq-10',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: 'EXTI 外部中断支持的触发方式有（ ）',
    options: [
      '上升沿、下降沿、双边沿（上升/下降都触发）',
      '只有高电平触发',
      '只有上升沿触发',
      '只有软件触发'
    ],
    answer: 'A',
    explanation: 'EXTI 的触发选择寄存器支持上升沿、下降沿、或双边沿触发，也支持事件/中断两种响应方式（事件不产生中断）。'
  },
  {
    id: 'irq-11',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: 'F1 标准库配置一个 GPIO 引脚的外部中断，除了使能 GPIO 时钟外，还需要（ ）',
    options: [
      '使能 AFIO 时钟、配置 EXTI 线映射与触发方式、配置 NVIC',
      '只要配置 GPIO 输入模式即可',
      '使能 DMA 时钟',
      '配置 BSRR 寄存器'
    ],
    answer: 'A',
    explanation: 'F1 外部中断完整配置：GPIO 输入模式 + AFIO 时钟使能与引脚映射（GPIO_EXTILineConfig）+ EXTI 线触发方式（EXTI_Init）+ NVIC 使能中断。F4 系列用 SYSCFG 代替 AFIO。'
  },
  {
    id: 'irq-12',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '进入 EXTI 中断服务函数后，必须（ ）',
    options: [
      '清除 EXTI 挂起标志，否则会一直进入中断',
      '关闭所有其他中断',
      '重新配置 GPIO',
      '调用 Delay_ms 等待按键稳定'
    ],
    answer: 'A',
    explanation: '中断标志位在硬件层面不会自动清除（部分外设需手动），不清除挂起标志会导致中断反复触发、主程序被卡死。EXTI 用 EXTI_ClearITPendingBit 清除。'
  },
  {
    id: 'irq-13',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: 'SysTick 定时器的位宽是（ ）',
    options: ['24 位', '16 位', '32 位', '8 位'],
    answer: 'A',
    explanation: 'SysTick 是 Cortex-M3/M4 内核自带的 24 位递减计数器，计数到 0 自动重装载并触发异常（可配置）。'
  },
  {
    id: 'irq-14',
    category: '中断与 NVIC / EXTI',
    type: 'judge',
    question: '中断服务函数与主程序共享的全局变量应使用 volatile 修饰。',
    answer: '对',
    explanation: 'ISR 修改的变量主程序也要读，若不声明 volatile，编译器可能把变量优化到寄存器，导致主程序读不到中断更新的值。'
  },
  {
    id: 'irq-15',
    category: '中断与 NVIC / EXTI',
    type: 'judge',
    question: 'Cortex-M3 中，中断优先级数值越小，优先级越高。',
    answer: '对',
    explanation: '这是 Cortex-M 与 FreeRTOS 任务优先级相反的地方：Cortex-M 中断优先级 0 最高；FreeRTOS 任务优先级数字越大越高。'
  },
  {
    id: 'irq-16',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '关于 NVIC 的中断嵌套（抢占），下列说法正确的是（ ）',
    options: [
      '抢占优先级更高的中断可以打断正在执行的较低优先级中断',
      '任何中断都可以打断任何中断',
      '中断不能嵌套执行',
      '只有 SysTick 可以嵌套'
    ],
    answer: 'A',
    explanation: '当高抢占优先级中断请求到来时，会暂停（抢占）低优先级中断的执行，处理完再返回，这就是可嵌套中断。同抢占优先级不能互相抢占。'
  },
  {
    id: 'irq-17',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '临界区（Critical Section）保护的主要目的是（ ）',
    options: [
      '防止共享数据在访问过程中被中断/其他任务打断，造成数据不一致',
      '提高 CPU 主频',
      '降低功耗',
      '加快中断响应'
    ],
    answer: 'A',
    explanation: '访问共享资源（全局变量、寄存器序列）时进入临界区（关中断或挂起调度器），保证读-改-写过程不被打断，避免数据竞争。'
  },
  {
    id: 'irq-18',
    category: '中断与 NVIC / EXTI',
    type: 'judge',
    question: '即使外设中断事件已经发生，只要没有在 NVIC 中使能该中断，CPU 就不会进入对应中断服务函数。',
    answer: '对',
    explanation: '外设中断源使能（如 EXTI_IMR）和 NVIC 通道使能（NVIC_Init）是两级开关，缺一不可；只配置外设不配置 NVIC，中断不会触发。'
  },
  {
    id: 'irq-19',
    category: '中断与 NVIC / EXTI',
    type: 'blank',
    question: 'STM32F103 的 EXTI 外部中断线编号范围是 EXTI0 ~ EXTI___（填数字）。',
    answer: ['15'],
    explanation: 'F1 有 16 条外部中断线 EXTI0~EXTI15，对应每组 GPIO 的 Pin0~Pin15。'
  },
  {
    id: 'irq-20',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '按键按下瞬间（引脚从高变低）触发中断，最常用的 EXTI 触发方式是（ ）',
    options: ['下降沿触发', '上升沿触发', '高电平触发', '任意边沿都不行'],
    answer: 'A',
    explanation: '按键接地时按下使引脚从高变低，用下降沿触发即可在按下瞬间产生中断；若检测松开则用上升沿。'
  },
  {
    id: 'irq-21',
    category: '中断与 NVIC / EXTI',
    type: 'judge',
    question: '中断服务函数的函数名必须与启动文件中断向量表中定义的名称一致（如 EXTI0_IRQHandler）。',
    answer: '对',
    explanation: '启动文件向量表里声明了每个中断的函数符号，编译器链接时把同名函数填入向量表，函数名写错则该中断无法进入（可能 HardFault）。'
  },
  {
    id: 'irq-22',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: 'HAL 库中，外部中断的回调函数是（ ）',
    options: [
      'HAL_GPIO_EXTI_Callback(GPIO_Pin)',
      'EXTI0_IRQHandler()',
      'GPIO_Init()',
      'HAL_NVIC_EnableIRQ()'
    ],
    answer: 'A',
    explanation: 'HAL 库在 HAL_GPIO_EXTI_IRQHandler 里清标志并调用用户回调 HAL_GPIO_EXTI_Callback，用户重写该回调处理业务；中断向量函数名仍是 EXTIx_IRQHandler。'
  },
  {
    id: 'irq-23',
    category: '中断与 NVIC / EXTI',
    type: 'blank',
    question: 'Cortex-M3 中，中断优先级数值越小，优先级越 ___（填"高"或"低"）。',
    answer: ['高'],
    explanation: 'Cortex-M 的中断优先级数值与优先级相反：0 为最高。配置 NVIC 时注意别把优先级写反。'
  },
  {
    id: 'irq-24',
    category: '中断与 NVIC / EXTI',
    type: 'judge',
    question: '在 ISR 中调用带阻塞等待的延时函数会严重影响系统实时性。',
    answer: '对',
    explanation: 'ISR 中长时间占用 CPU 会阻塞同级及低优先级中断和主循环，实时任务无法及时响应；耗时工作应放到主循环或 RTOS 任务中。'
  },
  {
    id: 'irq-25',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '配置 NVIC 使能某个中断时，需要指定（ ）',
    options: [
      '中断通道号（IRQn）、抢占优先级、子优先级',
      '中断函数名',
      'GPIO 引脚号',
      '时钟源'
    ],
    answer: 'A',
    explanation: 'NVIC_Init 需要填写 NVIC_IRQChannel（通道号）、NVIC_IRQChannelPreemptionPriority（抢占）、NVIC_IRQChannelSubPriority（子优先级）并使能。'
  },
  {
    id: 'irq-26',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '关于中断标志的清除时机，正确的是（ ）',
    options: [
      '进入中断后尽早清除，避免同一中断重复触发',
      '永远不需要清除',
      '必须在中断返回后才能清除',
      '只能由硬件自动清除'
    ],
    answer: 'A',
    explanation: '一般进入 ISR 后先清除挂起标志（部分场景先读数据再清标志），防止处理期间同一事件再次进入；对电平触发类中断还需等外部条件解除。'
  },
  {
    id: 'irq-27',
    category: '中断与 NVIC / EXTI',
    type: 'judge',
    question: 'F4 系列中，选择 EXTI 线的 GPIO 映射使用的是 SYSCFG 而不是 AFIO。',
    answer: '对',
    explanation: 'F1 用 AFIO（复用功能 IO）做 EXTI 引脚映射；F4 改用 SYSCFG（系统配置控制器）的 EXTICR 寄存器完成同样功能。'
  },
  {
    id: 'irq-28',
    category: '中断与 NVIC / EXTI',
    type: 'single',
    question: '多个按键（PA0、PB1、PC2…）分别要触发不同中断时，正确做法是（ ）',
    options: [
      '分别映射到 EXTI0、EXTI1、EXTI2 等不同的中断线',
      '全部映射到 EXTI0',
      '只能用轮询不能用中断',
      '把它们都接到同一个引脚'
    ],
    answer: 'A',
    explanation: '每个引脚对应唯一的 EXTI 线（Pin0→EXTI0，Pin1→EXTI1…），不同端口相同 Pin 号才需要选一。按键用不同 Pin 即可映射到不同 EXTI 线、进入不同 ISR。'
  },

  // ============ 定时器与 PWM（28 题） ============
  {
    id: 'timer-01',
    category: '定时器与 PWM',
    type: 'single',
    question: '设 AHB = 72MHz，APB1 预分频系数为 2（PCLK1 = 36MHz），则挂载在 APB1 上的 TIM2 输入时钟频率为（ ）',
    options: ['36MHz', '72MHz', '18MHz', '144MHz'],
    answer: 'B',
    explanation: 'STM32 中当 APB 预分频系数不等于 1 时，定时器时钟 = PCLK × 2，即 36MHz × 2 = 72MHz。这是为了让定时器获得更高的计数分辨率。'
  },
  {
    id: 'timer-02',
    category: '定时器与 PWM',
    type: 'single',
    question: '定时器输出 PWM 时，占空比由哪个寄存器与 ARR（自动重装载值）比较决定？（ ）',
    options: ['PSC（预分频寄存器）', 'CNT（计数器）', 'CCRx（捕获/比较寄存器）', 'CR1（控制寄存器）'],
    answer: 'C',
    explanation: 'PWM 模式下计数器 CNT 与 CCRx 比较：CNT < CCRx 时输出有效电平。占空比 = CCRx / (ARR+1)；PSC 决定计数时钟频率，ARR 决定计数上限（周期）。'
  },
  {
    id: 'timer-03',
    category: '定时器与 PWM',
    type: 'judge',
    question: 'STM32 定时器的输入捕获功能可以用于测量外部脉冲信号的周期或脉宽。',
    answer: '对',
    explanation: '输入捕获在检测到引脚边沿时把计数器 CNT 的值锁存到 CCRx，通过相邻两次捕获值之差可计算脉冲周期/脉宽，常用于测速、红外解码、超声波测距。'
  },
  {
    id: 'timer-04',
    category: '定时器与 PWM',
    type: 'blank',
    question: '定时器预分频器 PSC = 71，计数时钟 72MHz 时，计数器每计数一次需要 ___ us（微秒，填数字）。',
    answer: ['1', '1us', '1 us'],
    explanation: '计数时钟 = 72MHz / (PSC + 1) = 72MHz / 72 = 1MHz，即每 1 微秒计数一次。注意 PSC 需要加 1。'
  },
  {
    id: 'timer-05',
    category: '定时器与 PWM',
    type: 'single',
    question: '设定时器计数时钟 1MHz，ARR = 999，则更新事件（溢出中断）的频率是（ ）',
    options: ['1kHz', '1MHz', '100Hz', '10kHz'],
    answer: 'A',
    explanation: '更新频率 = 计数时钟 / (ARR + 1) = 1MHz / 1000 = 1kHz（每 1ms 溢出一次）。这是定时器定时的核心公式。'
  },
  {
    id: 'timer-06',
    category: '定时器与 PWM',
    type: 'single',
    question: 'ARR = 999、CCR = 500 时，PWM 输出的占空比约为（ ）',
    options: ['50%', '100%', '0.5%', '25%'],
    answer: 'A',
    explanation: '占空比 = CCR / (ARR + 1) = 500 / 1000 = 50%，即高电平时间占半个周期。'
  },
  {
    id: 'timer-07',
    category: '定时器与 PWM',
    type: 'single',
    question: '用输入捕获测量一个方波的周期，正确做法是（ ）',
    options: [
      '捕获两次相邻同沿（如上升沿）的 CNT 值，差值即为周期（折合时间）',
      '捕获一次 CNT 值即可',
      '读取 ARR 的值',
      '读取 PSC 的值'
    ],
    answer: 'A',
    explanation: '连续捕获两个上升沿时刻的计数器值，差值 × 计数周期 = 信号周期；若测量脉宽则捕获上升沿与下降沿之差。'
  },
  {
    id: 'timer-08',
    category: '定时器与 PWM',
    type: 'single',
    question: 'F1 中，通用定时器 TIM2~TIM5 挂载在（ ）',
    options: ['APB1 总线', 'APB2 总线', 'AHB 总线', '专用定时器总线'],
    answer: 'A',
    explanation: 'TIM2~TIM7、USART2/3、I2C1/2、SPI2 等在 APB1（最高 36MHz）；TIM1、TIM8 和 USART1、GPIO 等在 APB2（最高 72MHz）。'
  },
  {
    id: 'timer-09',
    category: '定时器与 PWM',
    type: 'single',
    question: '定时器的计数模式不包括（ ）',
    options: ['向上计数', '向下计数', '中心对齐计数', '随机计数'],
    answer: 'D',
    explanation: '定时器支持向上计数（0→ARR）、向下计数（ARR→0）和中心对齐（先上后下）三种模式，没有随机计数模式。'
  },
  {
    id: 'timer-10',
    category: '定时器与 PWM',
    type: 'judge',
    question: '定时器计数到 ARR 值产生溢出，会触发更新事件（可产生更新中断）。',
    answer: '对',
    explanation: 'CNT 达到 ARR 后溢出清零并产生更新事件 UEV，可配置更新中断（TIM_IT_Update）用于定时中断或软件定时。'
  },
  {
    id: 'timer-11',
    category: '定时器与 PWM',
    type: 'blank',
    question: '定时器预分频器 PSC 的实际分频系数为 PSC + ___（填数字）。',
    answer: ['1'],
    explanation: '预分频值为 0~65535，实际分频 = PSC + 1。例如 PSC=71 时 72MHz 分频为 1MHz。'
  },
  {
    id: 'timer-12',
    category: '定时器与 PWM',
    type: 'single',
    question: '中心对齐模式（Center-Aligned）的计数方式是（ ）',
    options: [
      '从 0 向上计数到 ARR，再向下计数到 0，循环往复',
      '从 ARR 直接跳到 0',
      '只在 0 和 1 之间计数',
      '由外部信号控制计数方向'
    ],
    answer: 'A',
    explanation: '中心对齐模式计数器先向上到 ARR 再向下到 0，产生的 PWM 波形对称，常用于电机控制等需要对称 PWM 的场景。'
  },
  {
    id: 'timer-13',
    category: '定时器与 PWM',
    type: 'single',
    question: '高级定时器（TIM1/TIM8）独有的功能是（ ）',
    options: [
      '互补 PWM 输出、死区插入、刹车输入',
      '输入捕获',
      '定时中断',
      '编码器接口'
    ],
    answer: 'A',
    explanation: 'TIM1/TIM8 作为高级定时器支持互补输出（CHx/CHxN）、死区时间和刹车功能，用于 H 桥/三相电机驱动防止上下管直通。'
  },
  {
    id: 'timer-14',
    category: '定时器与 PWM',
    type: 'single',
    question: 'PWM 死区时间（Dead Time）的作用是（ ）',
    options: [
      '防止互补输出的上下管同时导通造成短路',
      '提高 PWM 频率',
      '增大占空比',
      '降低定时器功耗'
    ],
    answer: 'A',
    explanation: '互补 PWM 中上下管切换需要时间，死区让一路先关断、延迟后再开另一路，避免直通短路损坏功率管。'
  },
  {
    id: 'timer-15',
    category: '定时器与 PWM',
    type: 'judge',
    question: '定时器的编码器接口模式可以直接对正交编码器（A/B 相）计数，用于测转速。',
    answer: '对',
    explanation: '编码器模式把定时器的两个输入通道接到编码器 A/B 相，根据相位关系自动加减计数，结合方向判断即可测转速/位移。'
  },
  {
    id: 'timer-16',
    category: '定时器与 PWM',
    type: 'single',
    question: 'PWM 模式 1 与模式 2 的区别是（ ）',
    options: [
      '有效电平相反：模式 1 在 CNT<CCR 时输出有效电平，模式 2 相反',
      '模式 2 输出频率更高',
      '模式 1 只能输出低电平',
      '没有区别'
    ],
    answer: 'A',
    explanation: '模式 1：CNT<CCR 输出有效电平；模式 2：CNT>CCR 输出有效电平。两者占空比一致但极性相反，常配合极性配置使用。'
  },
  {
    id: 'timer-17',
    category: '定时器与 PWM',
    type: 'single',
    question: 'PWM 输出频率为 1kHz 时，周期是（ ）',
    options: ['1ms', '1us', '10ms', '100us'],
    answer: 'A',
    explanation: '频率与周期互为倒数：1kHz 的周期 = 1/1000s = 1ms。'
  },
  {
    id: 'timer-18',
    category: '定时器与 PWM',
    type: 'blank',
    question: '设计数时钟 72MHz、PSC=71、ARR=7199，则更新中断频率为 ___ Hz（填数字）。',
    answer: ['100', '100hz'],
    explanation: '72MHz / (71+1) / (7199+1) = 72MHz / 72 / 7200 = 100Hz，即每 10ms 中断一次。'
  },
  {
    id: 'timer-19',
    category: '定时器与 PWM',
    type: 'single',
    question: '改变 PWM 占空比时，以下说法正确的是（ ）',
    options: [
      '修改 CCRx 的值（配合预装载，在更新事件后生效）',
      '修改 PSC 的值',
      '修改 CR1 寄存器',
      '修改 GPIO 配置寄存器'
    ],
    answer: 'A',
    explanation: '占空比由 CCRx 决定，运行中直接改 CCRx 即可。使能预装载（ARPE）后新值在更新事件才生效，避免波形中间突变。'
  },
  {
    id: 'timer-20',
    category: '定时器与 PWM',
    type: 'judge',
    question: 'PWM 的周期由 PSC 和 ARR 共同决定，分辨率则由计数时钟决定。',
    answer: '对',
    explanation: '周期 = (ARR+1) × (PSC+1) / 计数时钟；计数时钟越高，占空比可调节的步进越细（分辨率越高）。'
  },
  {
    id: 'timer-21',
    category: '定时器与 PWM',
    type: 'single',
    question: '定时器时基单元（Time Base）由哪些寄存器组成（ ）',
    options: ['CNT（计数器）、PSC（预分频）、ARR（自动重装载）、CR1', 'ODR、IDR、BSRR', 'MODER、OTYPER', 'CCR、CCER、CCMR'],
    answer: 'A',
    explanation: '时基单元 = 计数器 CNT + 预分频 PSC + 自动重装载 ARR + 控制寄存器 CR1，共同决定定时周期；CCR 等属于捕获/比较单元。'
  },
  {
    id: 'timer-22',
    category: '定时器与 PWM',
    type: 'single',
    question: '测量脉冲宽度（高电平持续时间）的正确方法是（ ）',
    options: [
      '捕获上升沿与随后下降沿的 CNT 值，两者之差即脉宽',
      '捕获两个上升沿的差值',
      '读取 ODR 寄存器',
      '把引脚配置为输出'
    ],
    answer: 'A',
    explanation: '先在上升沿捕获 CNT 值，再在下降沿捕获 CNT 值，两个捕获值之差（折合时间）就是高电平脉宽。'
  },
  {
    id: 'timer-23',
    category: '定时器与 PWM',
    type: 'single',
    question: 'F1 定时器输入捕获的边沿选择支持（ ）',
    options: ['上升沿、下降沿、双边沿', '只有上升沿', '只有下降沿', '任意电平'],
    answer: 'A',
    explanation: '捕获/比较模式寄存器（CCMR）可配置捕获边沿为上升沿、下降沿或双边沿，与 PWM 输入模式配合还能直接测频率和占空比。'
  },
  {
    id: 'timer-24',
    category: '定时器与 PWM',
    type: 'judge',
    question: '定时器产生的中断服务函数中应尽快清除更新中断标志（TIM_ClearITPendingBit）。',
    answer: '对',
    explanation: '与所有中断一样，定时器更新中断标志若不及时清除会反复触发；标准库用 TIM_ClearITPendingBit(TIMx, TIM_IT_Update) 清除。'
  },
  {
    id: 'timer-25',
    category: '定时器与 PWM',
    type: 'single',
    question: '使用定时器做 1ms 软件定时，下列配置合理的是（ ）',
    options: [
      '计数时钟 72MHz，PSC=71（1MHz），ARR=999，开启更新中断',
      'PSC=0，ARR=65535',
      '直接配置 GPIO',
      '使用看门狗代替'
    ],
    answer: 'A',
    explanation: '72MHz/(71+1)=1MHz 每 1us 计数一次，ARR=999 时 1000 次溢出即 1ms，更新中断里做定时处理。'
  },
  {
    id: 'timer-26',
    category: '定时器与 PWM',
    type: 'judge',
    question: '通用定时器可以同时用于定时中断、PWM 输出和输入捕获。',
    answer: '对',
    explanation: '通用定时器（TIM2~TIM5 等）功能丰富，多个通道可分别配置为 PWM 输出或输入捕获，更新中断用于定时，同一外设可复用。'
  },
  {
    id: 'timer-27',
    category: '定时器与 PWM',
    type: 'single',
    question: 'F1 中，TIM1 的输入时钟来自（ ）',
    options: ['APB2（TIM1 挂在 APB2，预分频≠1 时为其 2 倍）', 'APB1', 'LSI', 'HSE 直接驱动'],
    answer: 'A',
    explanation: 'TIM1/TIM8 挂在 APB2 上。与 APB1 规则相同：APB2 预分频≠1 时 TIM1 时钟 = PCLK2 × 2。'
  },
  {
    id: 'timer-28',
    category: '定时器与 PWM',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `// 目标：用 TIM2 定时中断实现 LED（PC13）1 秒翻转一次
void TIM2_IRQHandler(void)
{
    uint8_t i;
    for (i = 0; i < 100; i++)
    {
        GPIO_ResetBits(GPIOC, GPIO_Pin_13);
        Delay_ms(10);
        GPIO_SetBits(GPIOC, GPIO_Pin_13);
        Delay_ms(10);
    }
    TIM_ClearITPendingBit(TIM2, TIM_IT_Update);
}`,
    options: [
      '在定时器中断里做耗时操作（1 秒延时+翻转），中断被长时间占用，应只置标志位，LED 逻辑放主循环',
      '没有清除定时器中断标志',
      'TIM2 不能产生中断',
      '代码没有问题'
    ],
    answer: 'A',
    explanation: '定时器中断每 1ms 进入一次，却在里面执行约 2 秒的延时循环，中断几乎一直被占用，主程序和其他中断无法运行。正确做法：中断里只做标志置位或计数累加，主循环检测标志翻转 LED。'
  }
];
