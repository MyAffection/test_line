// ============================================================
// STM32 题库 1：基础与架构 + GPIO（共 58 题，中等难度）
// 变量名：QUESTIONS_STM32_CORE
// ============================================================

const QUESTIONS_STM32_CORE = [
  // ============ STM32 基础与架构（28 题） ============
  {
    id: 'stm32-basic-01',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'STM32F103 系列单片机使用的内核是（ ）',
    options: ['ARM Cortex-M0', 'ARM Cortex-M3', 'ARM Cortex-M4F', 'ARM Cortex-A7'],
    answer: 'B',
    explanation: 'STM32F1 系列（如 F103）基于 ARM Cortex-M3 内核，最高运行频率 72MHz。Cortex-M0 用于 F0 系列，Cortex-M4 带 FPU/DSP 指令、用于 F4 系列，Cortex-A7 属于应用处理器（跑 Linux 用）。'
  },
  {
    id: 'stm32-basic-02',
    category: 'STM32 基础与架构',
    type: 'single',
    question: '关于 STM32 的"位带（Bit-Banding）"操作，下列说法正确的是（ ）',
    options: [
      '可以对 SRAM 和外设寄存器的单个位进行原子读写，避免"读-改-写"被中断破坏',
      '位带操作只能用于 Flash 区域',
      '位带操作会显著降低 CPU 访问速度',
      '位带区只有外设区，没有 SRAM 区'
    ],
    answer: 'A',
    explanation: 'Cortex-M3 内核提供位带功能：将 SRAM（0x20000000 起）和外设（0x40000000 起）各 1MB 区域映射到两个 32MB 的位带别名区。通过别名区读写一个 32 位字，即可原子地置位/清零对应的一个位，常用于 GPIO 输出翻转，避免普通"读-改-写"在中断中被破坏。'
  },
  {
    id: 'stm32-basic-03',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'STM32 上电复位后，程序最先执行的是（ ）',
    options: [
      'main() 函数',
      'Reset_Handler 复位中断服务程序',
      'SysTick 中断服务函数',
      '用户自定义的初始化函数'
    ],
    answer: 'B',
    explanation: '上电后 CPU 从向量表首地址取出初始栈指针（SP），再取向量表第二个字（复位向量）跳转到 Reset_Handler 执行。Reset_Handler 负责复制 .data 段、清零 .bss 段、调用 SystemInit() 配置时钟，最后才跳转 main()。这些步骤由启动文件 startup_stm32f10x_xx.s 完成。'
  },
  {
    id: 'stm32-basic-04',
    category: 'STM32 基础与架构',
    type: 'judge',
    question: 'STM32F103 采用 Cortex-M3 内核，内部为改进的哈佛结构，指令总线与数据总线分离。',
    answer: '对',
    explanation: 'Cortex-M3 内核内部采用改进的哈佛结构：指令总线（I-Bus）与数据总线（D-Bus）分离，可并行取指和访问数据，提高执行效率；同时通过系统总线（S-Bus）访问外设，但对外统一编址。'
  },
  {
    id: 'stm32-basic-05',
    category: 'STM32 基础与架构',
    type: 'blank',
    question: 'STM32F103 的最高系统主频为 ___ MHz（填数字）。',
    answer: ['72', '72mhz', '72 mhz'],
    explanation: 'STM32F103 最高主频 72MHz，典型配置为 HSE 外部 8MHz 晶振 + PLL 倍频 ×9 得到。'
  },
  {
    id: 'stm32-basic-06',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'Cortex-M3 内核运行模式分为（ ）',
    options: [
      '线程模式（Thread）和处理模式（Handler）',
      '用户模式和特权模式',
      '用户模式和系统模式',
      '前台模式和后台模式'
    ],
    answer: 'A',
    explanation: 'Cortex-M3 有两种运行模式：线程模式（运行普通程序）和处理模式（运行异常/中断）。通常通过 CONTROL 寄存器区分特权/非特权访问等级。'
  },
  {
    id: 'stm32-basic-07',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'C 语言中 volatile 关键字的作用是（ ）',
    options: [
      '告诉编译器该变量可能被外部（中断/硬件）修改，禁止优化掉对该变量的访问',
      '让变量存储在 Flash 中',
      '让变量只能被一个函数访问',
      '使变量变为常量'
    ],
    answer: 'A',
    explanation: 'volatile 告知编译器每次使用都从内存重新读取，防止优化。中断服务函数与主程序共享的变量、寄存器映射变量都必须加 volatile。'
  },
  {
    id: 'stm32-basic-08',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'STM32 的中断向量表（Vector Table）通常存放在（ ）',
    options: [
      'Flash 起始地址（如 0x08000000）',
      'SRAM 起始地址',
      '外设寄存器区',
      '备份寄存器区'
    ],
    answer: 'A',
    explanation: '向量表默认位于 Flash 起始处（0x08000000），含初始栈指针和所有中断服务函数入口地址。若启用 BootLoader 跳转，可通过 SCB->VTOR 重定向向量表。'
  },
  {
    id: 'stm32-basic-09',
    category: 'STM32 基础与架构',
    type: 'single',
    question: '启动文件中的 SystemInit() 函数主要作用是（ ）',
    options: [
      '配置系统时钟（选择时钟源、PLL 倍频等）',
      '初始化所有 GPIO',
      '启动操作系统',
      '清除所有中断'
    ],
    answer: 'A',
    explanation: 'SystemInit() 在跳转 main() 前被调用，负责把系统时钟配置到目标频率（如 72MHz），并设置 Flash 等待周期等。'
  },
  {
    id: 'stm32-basic-10',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'Cortex-M3 内核的栈增长方向是（ ）',
    options: ['满递减（向下增长）', '满递增（向上增长）', '空递减', '空递增'],
    answer: 'A',
    explanation: 'Cortex-M3 使用"满递减"栈：栈指针指向最后压入的数据，向低地址方向增长。因此任务栈分配时通常把栈顶地址传给 RTOS 作为初始栈指针。'
  },
  {
    id: 'stm32-basic-11',
    category: 'STM32 基础与架构',
    type: 'single',
    question: '关于 CMSIS，下列说法正确的是（ ）',
    options: [
      'CMSIS 是 ARM 提供的软件接口标准，统一了 Cortex-M 内核与外设的访问方式',
      'CMSIS 是一种编程语言',
      'CMSIS 只能用于 STM32',
      'CMSIS 是硬件仿真器'
    ],
    answer: 'A',
    explanation: 'CMSIS（Cortex Microcontroller Software Interface Standard）定义统一的内核寄存器访问、NVIC/SysTick 操作接口，让代码可在不同厂商 Cortex-M 芯片间移植。'
  },
  {
    id: 'stm32-basic-12',
    category: 'STM32 基础与架构',
    type: 'single',
    question: '中断向量表的第一个元素存放的是（ ）',
    options: ['初始栈指针（MSP）', '复位向量', 'main 函数地址', 'SysTick 中断入口'],
    answer: 'A',
    explanation: '向量表第 0 个字是初始主栈指针 MSP，第 1 个字才是复位向量（Reset_Handler）。上电后硬件自动读取这两个值完成初始化。'
  },
  {
    id: 'stm32-basic-13',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'C 程序中全局变量分为已初始化（.data）和未初始化（.bss），其中 .bss 段（ ）',
    options: [
      '启动时由启动代码清零',
      '不需要占用内存',
      '存储在 Flash 中且不可写',
      '只能存放局部变量'
    ],
    answer: 'A',
    explanation: '.bss 段存放未初始化或初始化为 0 的全局变量，启动代码会在进入 main 前将其清零。.data 段则从 Flash 复制初始值到 SRAM。'
  },
  {
    id: 'stm32-basic-14',
    category: 'STM32 基础与架构',
    type: 'judge',
    question: 'Cortex-M3 内核默认采用小端（Little-Endian）字节序。',
    answer: '对',
    explanation: 'Cortex-M3 默认小端模式：低字节存放在低地址。STM32 配置字中也默认小端，网络传输等场景才需手动做字节序转换。'
  },
  {
    id: 'stm32-basic-15',
    category: 'STM32 基础与架构',
    type: 'judge',
    question: '用 const 修饰的全局变量通常存放在 Flash（只读区域），运行时不可修改。',
    answer: '对',
    explanation: 'const 全局变量放在只读数据段（.rodata），一般烧写在 Flash 中。试图写它会触发 HardFault（总线错误）。'
  },
  {
    id: 'stm32-basic-16',
    category: 'STM32 基础与架构',
    type: 'judge',
    question: 'C 语言中函数内的局部变量默认存放在栈上，函数返回后即失效。',
    answer: '对',
    explanation: '局部变量生命周期在函数栈帧内，函数返回后栈空间被回收，因此不能返回局部变量的地址给调用者继续使用。'
  },
  {
    id: 'stm32-basic-17',
    category: 'STM32 基础与架构',
    type: 'blank',
    question: 'Cortex-M3 是 ___ 位处理器（填数字）。',
    answer: ['32', '32位'],
    explanation: 'Cortex-M3 是 32 位 RISC 内核，寄存器（R0-R15）、数据总线均为 32 位，可寻址 4GB 空间。'
  },
  {
    id: 'stm32-basic-18',
    category: 'STM32 基础与架构',
    type: 'blank',
    question: 'STM32F103 的 SRAM 起始地址是 0x20000000，Flash 程序存储区起始地址是 0x___（填 8 位十六进制数字）。',
    answer: ['08000000'],
    explanation: 'STM32F1 的 Flash 从 0x08000000 开始（如 64KB/128KB/512KB），SRAM 从 0x20000000 开始，外设寄存器从 0x40000000 开始。'
  },
  {
    id: 'stm32-basic-19',
    category: 'STM32 基础与架构',
    type: 'single',
    question: '启动文件将 .data 段从 Flash 复制到 SRAM，是因为（ ）',
    options: [
      '已初始化全局变量的初值存在 Flash，运行时要搬到可写的 SRAM',
      'Flash 太小装不下',
      'SRAM 读取速度比 Flash 快不了多少',
      '为了让变量只读'
    ],
    answer: 'A',
    explanation: '.data 段的初始值烧录在 Flash 中，运行时需要复制到 SRAM 才能被正常读写；.bss 段则直接在 SRAM 清零。'
  },
  {
    id: 'stm32-basic-20',
    category: 'STM32 基础与架构',
    type: 'single',
    question: '关于 HAL 库与标准外设库（StdPeriph），下列说法正确的是（ ）',
    options: [
      'HAL 库分层更清晰、便于在不同 STM32 系列间移植，但代码体积与效率略逊于寄存器直接操作',
      '标准库比 HAL 库更难移植',
      'HAL 库完全不需要操作寄存器',
      '两者只能二选一，不能混用'
    ],
    answer: 'A',
    explanation: 'HAL 库封装度更高、可移植性好；标准库直接调用封装好的寄存器操作函数，效率更高但系列间差异大；底层都还是操作寄存器，实际项目经常混合使用。'
  },
  {
    id: 'stm32-basic-21',
    category: 'STM32 基础与架构',
    type: 'judge',
    question: '使用位带操作读取/修改某一位时，不会破坏其他位，是原子操作。',
    answer: '对',
    explanation: '位带别名区的一个字对应目标区的一位，读改写整个 32 位字即等价于原子地读/写那一位，不会出现"读-改-写"竞争问题。'
  },
  {
    id: 'stm32-basic-22',
    category: 'STM32 基础与架构',
    type: 'blank',
    question: 'ARM 架构中，程序计数器 PC 对应寄存器编号 R___（填数字）。',
    answer: ['15'],
    explanation: 'Cortex-M3 的 R15 是程序计数器 PC，R13 是栈指针 SP（MSP/PSP），R14 是链接寄存器 LR。'
  },
  {
    id: 'stm32-basic-23',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'SWD 调试接口使用哪两根信号线（ ）',
    options: ['SWDIO 与 SWCLK', 'TDI 与 TDO', 'MISO 与 MOSI', 'SCL 与 SDA'],
    answer: 'A',
    explanation: 'SWD（Serial Wire Debug）仅需 SWDIO（数据）和 SWCLK（时钟）两根线，比 JTAG 节省引脚，是 STM32 常用的调试/下载接口。'
  },
  {
    id: 'stm32-basic-24',
    category: 'STM32 基础与架构',
    type: 'judge',
    question: 'CMSIS 提供了 SysTick_Config() 函数用于配置系统节拍定时器。',
    answer: '对',
    explanation: 'CMSIS 的 core_cm3.h 提供 SysTick_Config(uint32_t ticks) 配置 SysTick 重装载值并使能中断，是 RTOS 移植的基础。'
  },
  {
    id: 'stm32-basic-25',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'main 函数末尾常见的 while(1) 空循环主要作用是（ ）',
    options: [
      '防止 main 函数返回后程序跑飞，保持主程序一直运行',
      '降低功耗',
      '释放内存',
      '等待中断自动退出'
    ],
    answer: 'A',
    explanation: '嵌入式程序不允许 main 返回（返回后没有代码可执行会跑飞），所以主逻辑放在 while(1) 中循环执行，配合中断/RTOS 完成任务。'
  },
  {
    id: 'stm32-basic-26',
    category: 'STM32 基础与架构',
    type: 'single',
    question: 'Cortex-M3 有两个堆栈指针，主堆栈指针是 MSP，另一个是（ ）',
    options: ['PSP（进程堆栈指针）', 'LR', 'PC', 'BASEPRI'],
    answer: 'A',
    explanation: 'MSP 用于处理模式和默认的线程模式；PSP 常用于 RTOS 给每个任务独立的栈。中断发生时硬件自动从当前使用的栈压栈。'
  },
  {
    id: 'stm32-basic-27',
    category: 'STM32 基础与架构',
    type: 'single',
    question: '关于位带别名区，若目标地址为 A、位号 n（0~7），则别名区地址计算方式为（ ）',
    options: [
      '0x22000000 + (A - 0x20000000) * 32 + n * 4',
      '0x22000000 + (A - 0x20000000) * 4 + n',
      'A + n',
      '0x20000000 + A * 32 + n'
    ],
    answer: 'A',
    explanation: 'SRAM 位带：别名地址 = 0x22000000 + (A - 0x20000000)×32 + n×4；外设区把 0x20000000 换成 0x40000000、0x22000000 换成 0x42000000。'
  },
  {
    id: 'stm32-basic-28',
    category: 'STM32 基础与架构',
    type: 'judge',
    question: 'STM32 的启动模式可以通过 BOOT0/BOOT1 引脚选择（主 Flash / 系统存储器 / SRAM 启动）。',
    answer: '对',
    explanation: 'BOOT0=0 从主 Flash 启动（正常模式）；BOOT0=1、BOOT1=0 从系统存储器启动（内置 BootLoader，可用于串口下载）；BOOT0=1、BOOT1=1 从 SRAM 启动。'
  },

  // ============ GPIO（30 题） ============
  {
    id: 'gpio-01',
    category: 'GPIO',
    type: 'single',
    question: '使用 HAL 库将 GPIO 引脚配置为推挽输出，GPIO_InitTypeDef 的 Mode 成员应设为（ ）',
    options: ['GPIO_MODE_OUTPUT_PP', 'GPIO_MODE_INPUT_PU', 'GPIO_MODE_ANALOG', 'GPIO_MODE_AF_OD'],
    answer: 'A',
    explanation: 'GPIO_MODE_OUTPUT_PP 为推挽输出（Push-Pull，可主动输出高低电平）；GPIO_MODE_INPUT_PU 为上拉输入；GPIO_MODE_ANALOG 为模拟输入（用于 ADC）；GPIO_MODE_AF_OD 为复用开漏输出（如 I2C）。'
  },
  {
    id: 'gpio-02',
    category: 'GPIO',
    type: 'single',
    question: 'STM32F103 的 GPIO 工作在开漏（Open-Drain）输出模式时，下列说法正确的是（ ）',
    options: [
      '输出高电平时由内部上拉电阻拉高',
      '只能主动输出低电平，输出高电平需要外部上拉电阻',
      '开漏模式无法输出低电平',
      '开漏模式与推挽模式没有区别'
    ],
    answer: 'B',
    explanation: '开漏输出时内部 N-MOS 导通输出低电平；N-MOS 关断时引脚呈高阻态，必须依靠外部上拉电阻才能得到高电平。典型应用：I2C 总线（线与）、不同电平器件互连。'
  },
  {
    id: 'gpio-03',
    category: 'GPIO',
    type: 'single',
    question: 'STM32F103 中，下列不属于 GPIO 输入模式的是（ ）',
    options: ['浮空输入', '上拉输入', '下拉输入', '开漏输入'],
    answer: 'D',
    explanation: 'F1 的 GPIO 输入模式有浮空输入、上拉输入、下拉输入、模拟输入四种；"开漏"属于输出模式（开漏输出），输入模式没有开漏一说。'
  },
  {
    id: 'gpio-04',
    category: 'GPIO',
    type: 'judge',
    question: 'STM32F103 的 GPIO 引脚输出速度（翻转速度）由 ODR 寄存器配置。',
    answer: '错',
    explanation: 'F1 的 GPIO 输出速度由 CRL/CRH 寄存器的 MODE 位配置，可选 2MHz / 10MHz / 50MHz；ODR 是输出数据寄存器（决定输出电平高低），与速度无关。'
  },
  {
    id: 'gpio-05',
    category: 'GPIO',
    type: 'blank',
    question: '标准外设库中，控制 GPIO 引脚输出高/低电平的数据寄存器是 ODR，而支持原子置位/复位的寄存器是 ___（填寄存器名，大写）。',
    answer: ['bsrr', 'gpiox->bsrr'],
    explanation: 'BSRR（Bit Set/Reset Register）位设置/清除寄存器：低 16 位写 1 置位对应引脚，高 16 位写 1 复位对应引脚。BSRR 为一次性写操作、原子且互不影响，推荐用它代替对 ODR 的"读-改-写"。'
  },
  {
    id: 'gpio-06',
    category: 'GPIO',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `// 推挽输出配置已完成，下面在 while(1) 中翻转 PA5
while (1)
{
    GPIOA->ODR |= (1 << 5);    // 置位：输出高电平
    GPIOA->ODR &= ~(1 << 5);   // 复位：输出低电平
}`,
    options: [
      'ODR 是只读寄存器，不能通过程序写入',
      '对 ODR 使用"读-改-写"操作不是原子的，可能被中断破坏，应改用 BSRR 寄存器',
      '应该配置 CRL 寄存器而不是 ODR',
      '代码没有问题'
    ],
    answer: 'B',
    explanation: '|= 和 &= 属于"读-改-写"：先读 ODR、修改、再写回。若在读与写之间发生中断，且中断也修改了同端口的其他引脚，会丢失对其它位的修改。推荐使用 BSRR：GPIOA->BSRR = (1 << 5) 置位 PA5，GPIOA->BSRR = (1 << (5 + 16)) 复位 PA5（F1 中 BSRR 高 16 位为复位位），一次写入、原子操作。'
  },
  {
    id: 'gpio-07',
    category: 'GPIO',
    type: 'single',
    question: 'STM32F103 中，配置低 8 个引脚（Pin0~Pin7）模式/速度的寄存器是（ ）',
    options: ['CRL', 'CRH', 'ODR', 'BSRR'],
    answer: 'A',
    explanation: 'F1 的 GPIO 配置用 CRL（控制 Pin0~7）和 CRH（控制 Pin8~15）两个 32 位寄存器，每 4 位配置一个引脚的 MODE（速度）和 CNF（模式）。'
  },
  {
    id: 'gpio-08',
    category: 'GPIO',
    type: 'single',
    question: 'STM32F103 的 GPIO 输出速度（MODE 位）可选值为（ ）',
    options: ['2MHz、10MHz、50MHz', '1MHz、10MHz、100MHz', '5MHz、20MHz、50MHz', '只能选一个固定值'],
    answer: 'A',
    explanation: 'F1 的 GPIO 输出速度可选 2MHz、10MHz、50MHz 三档，指引脚可达到的最大翻转速率，实际翻转频率取决于程序写 ODR/BSRR 的频率。'
  },
  {
    id: 'gpio-09',
    category: 'GPIO',
    type: 'single',
    question: 'GPIO 的"复用功能（AF）"模式用于（ ）',
    options: [
      '把引脚交给片内外设使用，如 USART、定时器、SPI 等',
      '把引脚配置为普通输入',
      '提高引脚输出电流',
      '让引脚可以同时输入输出'
    ],
    answer: 'A',
    explanation: '复用模式（F1 为 AF_PP/AF_OD）将引脚连接到内部外设信号（串口 TX/RX、PWM 输出等），此时引脚电平由外设控制，不再由 ODR 控制。'
  },
  {
    id: 'gpio-10',
    category: 'GPIO',
    type: 'single',
    question: 'GPIO 的模拟输入模式适用于（ ）',
    options: ['ADC 采样', '按键检测', 'LED 驱动', 'I2C 通信'],
    answer: 'A',
    explanation: '模拟输入模式关闭数字输入缓冲，把引脚直接接到 ADC 采样通道（如 PA1 接 ADC1_IN1），避免数字缓冲影响模拟信号。'
  },
  {
    id: 'gpio-11',
    category: 'GPIO',
    type: 'single',
    question: '按键一端接地（GND）、另一端接 GPIO，检测按键按下最合适的配置是（ ）',
    options: [
      '上拉输入，按键按下时读到低电平',
      '下拉输入，按键按下时读到低电平',
      '推挽输出',
      '模拟输入'
    ],
    answer: 'A',
    explanation: '按键接地时用内部上拉：未按下读高，按下后引脚被拉到地读低。反之按键接 VCC 则用下拉输入。'
  },
  {
    id: 'gpio-12',
    category: 'GPIO',
    type: 'single',
    question: 'STM32F103 的 GPIO 上电复位后的默认状态是（ ）',
    options: ['浮空输入', '推挽输出', '上拉输入', '模拟输入'],
    answer: 'A',
    explanation: '复位后 CRL/CRH 全为 0（输入模式、浮空），所有 GPIO 默认为浮空输入，所以未初始化的引脚电平是不确定的。'
  },
  {
    id: 'gpio-13',
    category: 'GPIO',
    type: 'single',
    question: 'LED 阳极接 VCC、阴极接 GPIO 引脚（共阳接法），要让 LED 点亮应（ ）',
    options: ['GPIO 输出低电平（灌电流）', 'GPIO 输出高电平（拉电流）', 'GPIO 配置为输入', 'GPIO 输出高阻'],
    answer: 'A',
    explanation: '共阳接法下 LED 阴极接 IO，IO 输出低电平时 LED 两端有压差而点亮，电流从 VCC 经 LED 流入引脚（灌电流）。'
  },
  {
    id: 'gpio-14',
    category: 'GPIO',
    type: 'single',
    question: '多个开漏输出引脚直接相连实现"线与"，必须（ ）',
    options: [
      '在外部加上拉电阻',
      '把引脚配置为推挽输出',
      '把所有引脚配置为模拟输入',
      '串联大电阻到地'
    ],
    answer: 'A',
    explanation: '开漏输出只能拉低不能拉高，多个开漏引脚共用一个外部上拉电阻，任何一个输出低电平总线就为低，这就是 I2C 的线与机制。'
  },
  {
    id: 'gpio-15',
    category: 'GPIO',
    type: 'single',
    question: 'STM32F103 的 GPIO 速度配置为 50MHz 表示（ ）',
    options: [
      '引脚最大翻转速率可达 50MHz，而不是固定输出 50MHz 方波',
      '引脚固定输出 50MHz 时钟',
      '引脚最大输出电流 50mA',
      '引脚输入采样率 50MHz'
    ],
    answer: 'A',
    explanation: '50MHz 是 GPIO 驱动电路允许的最大翻转速度（输出斜率），实际输出频率取决于程序，速度档位越高翻转越快但功耗和噪声越大。'
  },
  {
    id: 'gpio-16',
    category: 'GPIO',
    type: 'judge',
    question: 'GPIO 配置为输出模式后，程序仍可以通过 IDR 寄存器读回引脚的实际电平。',
    answer: '对',
    explanation: '输出模式下输入缓冲仍工作，读 IDR 可获取引脚实际电平（如外接负载拉低的情况），常用于"读回校验"。'
  },
  {
    id: 'gpio-17',
    category: 'GPIO',
    type: 'judge',
    question: '推挽输出模式的多个 GPIO 引脚可以直接并联使用（线与）。',
    answer: '错',
    explanation: '推挽输出同时输出相反电平时会形成短路（一个拉高一个拉低），不允许线与；只有开漏输出配合上拉才能安全地并联。'
  },
  {
    id: 'gpio-18',
    category: 'GPIO',
    type: 'judge',
    question: 'STM32F1 系列 GPIO 引脚的输出电流（灌/拉）能力有限，一般不建议超过约 20mA。',
    answer: '对',
    explanation: 'F1 数据手册规定单个引脚最大灌/拉电流约 ±25mA（绝对最大），长期稳定使用一般控制在 20mA 以内，驱动 LED 通常串限流电阻。'
  },
  {
    id: 'gpio-19',
    category: 'GPIO',
    type: 'blank',
    question: 'STM32F4 系列中，GPIO 输出速度由 ___ 寄存器配置（填寄存器名，大写）。',
    answer: ['ospeedr', 'gpiox->ospeedr'],
    explanation: 'F4 系列 GPIO 用 MODER/OTYPER/OSPEEDR/PUPDR 四个寄存器分别配置模式、类型、速度、上下拉；速度寄存器是 OSPEEDR。'
  },
  {
    id: 'gpio-20',
    category: 'GPIO',
    type: 'single',
    question: 'STM32F103 的 GPIOA~GPIOG 外设挂载在（ ）',
    options: ['APB2 总线上', 'APB1 总线上', 'AHB 总线上', '专用 GPIO 总线上'],
    answer: 'A',
    explanation: 'F1 的 GPIO 和 USART1、ADC、TIM1 等挂在 APB2 高速总线上；APB1 上是 USART2/3、定时器 2~7、I2C、SPI2 等低速外设。'
  },
  {
    id: 'gpio-21',
    category: 'GPIO',
    type: 'single',
    question: '标准外设库中，使能 GPIOA 时钟的正确写法是（ ）',
    options: [
      'RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOA, ENABLE)',
      'RCC_APB1PeriphClockCmd(RCC_APB1Periph_GPIOA, ENABLE)',
      'GPIOA_ClockCmd(ENABLE)',
      'RCC_AHBPeriphClockCmd(RCC_AHBPeriph_GPIOA, ENABLE)'
    ],
    answer: 'A',
    explanation: 'GPIO 在 APB2 上，用 RCC_APB2PeriphClockCmd 使能。忘记使能外设时钟是 STM32 最常见的"外设不工作"原因。'
  },
  {
    id: 'gpio-22',
    category: 'GPIO',
    type: 'single',
    question: '标准库读取 GPIO 引脚输入电平使用的函数是（ ）',
    options: [
      'GPIO_ReadInputDataBit(GPIOx, GPIO_Pin_x)',
      'GPIO_WriteBit(GPIOx, GPIO_Pin_x, Bit_SET)',
      'GPIO_SetBits(GPIOx, GPIO_Pin_x)',
      'GPIO_Init(GPIOx, &InitStruct)'
    ],
    answer: 'A',
    explanation: 'GPIO_ReadInputDataBit 读取 IDR 中对应位的电平（返回 Bit_SET/Bit_RESET）；WriteBit/SetBits 是输出操作；GPIO_Init 是配置函数。'
  },
  {
    id: 'gpio-23',
    category: 'GPIO',
    type: 'single',
    question: 'F1 的 BSRR 寄存器中，置位位（BS）和复位位（BR）分别位于（ ）',
    options: [
      '低 16 位为置位位，高 16 位为复位位',
      '高 16 位为置位位，低 16 位为复位位',
      '全部 32 位都是置位位',
      'BS 和 BR 各占 8 位'
    ],
    answer: 'A',
    explanation: 'BSRR[15:0] 写 1 置位对应引脚（输出高），BSRR[31:16] 写 1 复位对应引脚（输出低）。两者都写 1 时只执行复位（BR 优先）。'
  },
  {
    id: 'gpio-24',
    category: 'GPIO',
    type: 'judge',
    question: 'GPIO 配置为复用功能后，不能再通过 ODR 寄存器控制该引脚输出电平。',
    answer: '对',
    explanation: '复用模式下引脚由内部外设（USART/TIM/SPI 等）驱动，ODR 的写入不再影响引脚电平，普通输出控制必须先切回输出模式。'
  },
  {
    id: 'gpio-25',
    category: 'GPIO',
    type: 'single',
    question: '按键检测中软件去抖常用的方法是（ ）',
    options: [
      '检测到电平变化后延时约 10~20ms 再确认电平',
      '直接读取一次电平即可',
      '把按键配置为推挽输出',
      '用无限循环等待按键'
    ],
    answer: 'A',
    explanation: '机械按键按下/释放时有约 5~20ms 抖动，常见做法是检测到变化后延时再读一次确认（或用状态机/定时器轮询）。'
  },
  {
    id: 'gpio-26',
    category: 'GPIO',
    type: 'single',
    question: 'GPIO 的上下拉电阻（PUPDR/上拉下拉配置）作用是（ ）',
    options: [
      '给浮空输入引脚一个确定的默认电平',
      '增大引脚输出电流',
      '加快引脚翻转速度',
      '保护引脚防静电'
    ],
    answer: 'A',
    explanation: '上/下拉在引脚悬空时提供确定的电平（上拉为高、下拉为低），避免输入电平不确定导致误判；不能增强驱动能力。'
  },
  {
    id: 'gpio-27',
    category: 'GPIO',
    type: 'blank',
    question: '开漏输出的英文术语是 ___（填英文，单词间可带连字符）。',
    answer: ['opendrain', 'open-drain', 'open drain'],
    explanation: 'Open-Drain 开漏输出：N-MOS 只负责拉低，高电平靠外部上拉，常用于 I2C 和电平转换。'
  },
  {
    id: 'gpio-28',
    category: 'GPIO',
    type: 'judge',
    question: '浮空输入模式下，引脚悬空不接任何东西时，读到的电平是确定的（一定是高电平）。',
    answer: '错',
    explanation: '浮空输入没有任何上下拉，引脚悬空时电平不确定（受噪声影响），因此悬空引脚应配置上拉或下拉输入。'
  },
  {
    id: 'gpio-29',
    category: 'GPIO',
    type: 'single',
    question: '要使用 USART1 的 TX/RX 引脚（PA9/PA10），GPIO 应配置为（ ）',
    options: ['复用推挽输出（AF_PP）与浮空输入', '普通推挽输出', '模拟输入', '上拉输出'],
    answer: 'A',
    explanation: '外设引脚需配置为复用功能：TX 用复用推挽输出（AF_PP），RX 用浮空或上拉输入（F1 标准库配置）。HAL 库中对应 GPIO_MODE_AF_PP。'
  },
  {
    id: 'gpio-30',
    category: 'GPIO',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `// 目标：PA0 接按键（按下接地），检测按下翻转 PC13 上的 LED
GPIO_InitTypeDef s;
RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOA | RCC_APB2Periph_GPIOC, ENABLE);

s.GPIO_Pin = GPIO_Pin_0;
s.GPIO_Speed = GPIO_Speed_50MHz;
s.GPIO_Mode = GPIO_Mode_IPD;      // 下拉输入
GPIO_Init(GPIOA, &s);

s.GPIO_Pin = GPIO_Pin_13;
s.GPIO_Mode = GPIO_Mode_Out_PP;
GPIO_Init(GPIOC, &s);

while (1)
{
    if (GPIO_ReadInputDataBit(GPIOA, GPIO_Pin_0) == Bit_SET)
    {
        GPIO_ResetBits(GPIOC, GPIO_Pin_13);
    }
}`,
    options: [
      '按键按下接地，却配置成下拉输入（IPD），按下时读到的仍是低电平，判断条件永远不会满足',
      '忘了给 LED 加限流电阻',
      'GPIOA 时钟不需要使能',
      '代码没有问题'
    ],
    answer: 'A',
    explanation: '按键接地应该用上拉输入（IPU）：未按读高，按下读低。这里配成下拉输入（IPD），引脚被内部下拉，按下接地后仍是低电平，GPIO_ReadInputDataBit 恒为 Bit_RESET，if 永远不会成立。'
  }
];
