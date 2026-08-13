// ============================================================
// STM32 题库 3：USART 串口 + SPI/I2C + ADC 与 DMA（共 60 题，中等难度）
// 变量名：QUESTIONS_STM32_COM
// ============================================================

const QUESTIONS_STM32_COM = [
  // ============ USART 串口通信（15 题） ============
  {
    id: 'uart-01',
    category: '串口通信',
    type: 'single',
    question: 'USART 异步串口通信中，一帧数据通常包含（ ）',
    options: ['起始位 + 数据位 + 校验位（可选）+ 停止位', '只有数据位', '时钟线 + 数据位', '起始位 + 时钟位'],
    answer: 'A',
    explanation: '异步通信没有时钟线，依靠双方约定的波特率同步：1 个起始位（低电平）+ 8/9 位数据 + 可选校验位 + 1 或 2 个停止位。带时钟线的 SPI / I2C 属于同步通信。'
  },
  {
    id: 'uart-02',
    category: '串口通信',
    type: 'single',
    question: '波特率 9600bps，8 数据位、1 停止位、无校验，发送 1 字节约需（ ）',
    options: ['约 0.1ms', '约 1.04ms', '约 10ms', '约 1s'],
    answer: 'B',
    explanation: '每帧共 1（起始）+ 8（数据）+ 1（停止）= 10 位，耗时 = 10 / 9600 ≈ 1.04ms。'
  },
  {
    id: 'uart-03',
    category: '串口通信',
    type: 'single',
    question: '关于 SPI 与 I2C 的区别，下列说法错误的是（ ）',
    options: [
      'SPI 是全双工，I2C 是半双工',
      'SPI 通过片选信号 NSS 选择从机',
      'I2C 总线上的设备通过设备地址寻址',
      'SPI 和 I2C 都属于异步通信'
    ],
    answer: 'D',
    explanation: 'SPI（SCK/MOSI/MISO/NSS）和 I2C（SCL/SDA）都带时钟线，属于同步通信；USART 才是异步通信。'
  },
  {
    id: 'uart-04',
    category: '串口通信',
    type: 'judge',
    question: 'STM32F103 中，USART1 挂载在 APB2 总线上，USART2、USART3 挂载在 APB1 总线上。',
    answer: '对',
    explanation: 'USART1 挂 APB2（最高 72MHz），USART2/USART3 挂 APB1（最高 36MHz），因此 USART1 能获得更高的波特率。'
  },
  {
    id: 'uart-05',
    category: '串口通信',
    type: 'blank',
    question: 'USART 异步通信前，收发双方必须约定一致的 ___ 参数（填参数名，中文或英文均可），否则无法正确收发数据。',
    answer: ['波特率', 'baudrate', '波特率参数', 'baud rate', 'baud'],
    explanation: '异步通信无时钟线，靠波特率（每秒传输的码元数）同步；此外数据位、校验位、停止位的设置也必须一致。'
  },
  {
    id: 'uart-06',
    category: '串口通信',
    type: 'single',
    question: 'USART 发送一个字节的标准流程是（ ）',
    options: [
      '等待发送数据寄存器空（TXE）→ 把数据写入数据寄存器 DR',
      '直接写 DR 即可',
      '等待 RXNE 标志',
      '先读 ODR 再写 DR'
    ],
    answer: 'A',
    explanation: '发送前等 TXE（发送数据寄存器空）标志置位，表示可以写入新数据，然后写 DR；若开启发送完成中断，等 TC 标志可确保移位寄存器也发完。'
  },
  {
    id: 'uart-07',
    category: '串口通信',
    type: 'single',
    question: 'USART 接收数据的标准流程是（ ）',
    options: [
      '等待 RXNE（接收数据寄存器非空）标志置位，然后读 DR 获取数据',
      '轮询 TXE 标志',
      '读 BSRR 寄存器',
      '等待发送完成'
    ],
    answer: 'A',
    explanation: 'RXNE 置位表示收到一字节数据，此时读 DR（读 DR 会自动清除 RXNE）即可；中断方式则在该标志中断里读取。'
  },
  {
    id: 'uart-08',
    category: '串口通信',
    type: 'single',
    question: 'USART1 默认的 TX/RX 引脚是（ ）',
    options: ['PA9（TX）/ PA10（RX）', 'PA2/PA3', 'PB10/PB11', 'PC13/PC14'],
    answer: 'A',
    explanation: 'USART1 常用引脚 PA9=TX、PA10=RX（还有 PB6/PB7 重映射）；USART2 用 PA2/PA3，USART3 用 PB10/PB11。'
  },
  {
    id: 'uart-09',
    category: '串口通信',
    type: 'judge',
    question: 'USART 支持半双工单线模式（一根线分时收发）。',
    answer: '对',
    explanation: 'USART 的单线半双工模式用一个引脚（如 TX）分时发送/接收，适合节省引脚的场合；正常模式是全双工（TX+RX 两线）。'
  },
  {
    id: 'uart-10',
    category: '串口通信',
    type: 'judge',
    question: '波特率越高，单位时间传输的数据越多，但对线路质量和布线要求也越高。',
    answer: '对',
    explanation: '高波特率意味着更窄的码元，对信号完整性、线长、接口芯片要求更高，距离长时应适当降低波特率（如 9600/115200）。'
  },
  {
    id: 'uart-11',
    category: '串口通信',
    type: 'blank',
    question: 'USART 一帧数据以低电平的 ___ 位开始，以停止位结束（填：起始/停止）。',
    answer: ['起始', '起始位'],
    explanation: '起始位为低电平，标志一帧开始；停止位为高电平（1 或 2 位），标志一帧结束。空闲时 TX 线保持高电平。'
  },
  {
    id: 'uart-12',
    category: '串口通信',
    type: 'single',
    question: '串口奇偶校验位的作用是（ ）',
    options: [
      '检测传输中的单比特错误（简单检错）',
      '提高传输速度',
      '加密数据',
      '替代停止位'
    ],
    answer: 'A',
    explanation: '奇偶校验只能发现奇数个比特的错误，不能纠错也不能检测偶数个错误；它不增加吞吐量。更可靠的做法是加帧头/校验和（如 CRC）。'
  },
  {
    id: 'uart-13',
    category: '串口通信',
    type: 'single',
    question: 'USART 的波特率由什么决定（ ）',
    options: [
      '外设时钟（PCLK）和波特率寄存器 BRR 的值',
      'GPIO 的输出速度',
      'Flash 等待周期',
      'NVIC 优先级'
    ],
    answer: 'A',
    explanation: 'USART 波特率 = 外设时钟 / (16 × 分频系数)，分频系数写入 BRR 寄存器。配置后可用公式反推校验实际波特率。'
  },
  {
    id: 'uart-14',
    category: '串口通信',
    type: 'single',
    question: '串口发送大量数据时，若只用轮询（等待 TXE）方式，会（ ）',
    options: [
      '占用 CPU 等待时间，期间无法做其他事（阻塞）',
      '自动进入低功耗',
      '数据一定丢失',
      '提高波特率'
    ],
    answer: 'A',
    explanation: '轮询发送时 CPU 一直在等 TXE 标志，无法执行其他任务；大量数据或实时性要求高时应改用中断或 DMA 发送。'
  },
  {
    id: 'uart-15',
    category: '串口通信',
    type: 'single',
    question: '使用 DMA 发送串口数据的主要好处是（ ）',
    options: [
      '数据由 DMA 硬件自动搬运，CPU 可以同时处理其他任务',
      '波特率可以自动提高',
      '不需要配置 GPIO',
      '数据不会出错'
    ],
    answer: 'A',
    explanation: 'DMA 把内存中的数据按配置自动搬送到 USART DR，搬运完成后触发中断，CPU 无需逐字节等待，适合大批量串口发送/接收。'
  },

  // ============ SPI 与 I2C（15 题） ============
  {
    id: 'spi-i2c-01',
    category: 'SPI 与 I2C',
    type: 'single',
    question: 'SPI 总线通常由哪几根线组成（ ）',
    options: ['SCK、MOSI、MISO、NSS（片选）', 'SCL、SDA', 'TX、RX、GND', 'D+、D-'],
    answer: 'A',
    explanation: 'SPI 四线：SCK 时钟、MOSI 主出从入、MISO 主入从出、NSS 片选（选择从机）。'
  },
  {
    id: 'spi-i2c-02',
    category: 'SPI 与 I2C',
    type: 'single',
    question: '关于 SPI 通信，下列说法正确的是（ ）',
    options: [
      'SPI 是全双工，主从设备在时钟边沿同时发送和接收数据',
      'SPI 是半双工',
      'SPI 不需要时钟线',
      'SPI 只能一个主一个从'
    ],
    answer: 'A',
    explanation: 'SPI 是全双工同步通信：每个时钟周期主机同时发出 MOSI 数据并接收 MISO 数据；一个主机可挂多个从机（各占一个 NSS）。'
  },
  {
    id: 'spi-i2c-03',
    category: 'SPI 与 I2C',
    type: 'single',
    question: 'SPI 通信速率由什么决定（ ）',
    options: [
      'SCK 时钟频率（主设备通过波特率分频配置）',
      '从设备自己决定',
      '数据线的长度',
      'NSS 电平'
    ],
    answer: 'A',
    explanation: 'SPI 速率 = SCK 频率，由主机配置（如 SPI_BaudRatePrescaler 分频），从机需支持该速率；速率还与主从双方的驱动能力和布线有关。'
  },
  {
    id: 'spi-i2c-04',
    category: 'SPI 与 I2C',
    type: 'single',
    question: 'SPI 模式 0（CPOL=0，CPHA=0）表示（ ）',
    options: [
      '空闲时 SCK 为低电平，在第一个跳变沿（上升沿）采样数据',
      '空闲时 SCK 为高电平',
      '在下降沿采样',
      '没有时钟'
    ],
    answer: 'A',
    explanation: 'CPOL 决定空闲电平（0=低），CPHA 决定采样沿（0=第一个边沿）。模式 0（低空闲、上升沿采样）是最常用的 SPI 配置。'
  },
  {
    id: 'spi-i2c-05',
    category: 'SPI 与 I2C',
    type: 'single',
    question: 'I2C 总线使用哪两根线（ ）',
    options: ['SCL（时钟）和 SDA（数据）', 'SCK 和 MOSI', 'TX 和 RX', 'SWDIO 和 SWCLK'],
    answer: 'A',
    explanation: 'I2C 两线：SCL 时钟线 + SDA 数据线，均为开漏输出并需外部上拉电阻，通过设备地址区分总线上多个设备。'
  },
  {
    id: 'spi-i2c-06',
    category: 'SPI 与 I2C',
    type: 'single',
    question: 'I2C 的 7 位设备地址通信中，一帧地址字节由（ ）组成',
    options: ['7 位地址 + 1 位读写标志（R/W）', '8 位都是地址', '7 位地址 + 1 位起始位', '16 位地址'],
    answer: 'A',
    explanation: 'I2C 地址字节 = 7 位从机地址 + 1 位读写位（0=写，1=读），再加上 ACK 位，所以从机地址通常写作 7 位形式。'
  },
  {
    id: 'spi-i2c-07',
    category: 'SPI 与 I2C',
    type: 'single',
    question: 'I2C 通信的起始条件（START）是（ ）',
    options: [
      'SCL 为高电平时，SDA 产生一个高→低的跳变',
      'SDA 为高电平时，SCL 产生跳变',
      '两根线同时变低',
      'SCL 出现 9 个脉冲'
    ],
    answer: 'A',
    explanation: 'I2C 起始：SCL 高电平期间 SDA 由高变低；停止（STOP）：SCL 高电平期间 SDA 由低变高。这两个条件只在总线空闲/结束阶段出现。'
  },
  {
    id: 'spi-i2c-08',
    category: 'SPI 与 I2C',
    type: 'judge',
    question: 'I2C 总线上可以挂多个设备，通过不同的从机地址区分。',
    answer: '对',
    explanation: 'I2C 是总线型，所有设备共享 SCL/SDA，主机通过地址选中目标从机，未选中的从机不响应。'
  },
  {
    id: 'spi-i2c-09',
    category: 'SPI 与 I2C',
    type: 'judge',
    question: 'SPI 总线上也可以挂多个从机，每个从机通过独立的 NSS 片选信号选中。',
    answer: '对',
    explanation: 'SPI 多从机时主机为每个从机提供独立 NSS，通信时拉低目标从机的 NSS；只有被选中的从机参与数据交换。'
  },
  {
    id: 'spi-i2c-10',
    category: 'SPI 与 I2C',
    type: 'blank',
    question: 'I2C 的两根信号线是 SCL 和 ___（填三个字母）。',
    answer: ['sda'],
    explanation: 'SDA（Serial Data）串行数据线 + SCL（Serial Clock）串行时钟线，均为开漏、需外部上拉。'
  },
  {
    id: 'spi-i2c-11',
    category: 'SPI 与 I2C',
    type: 'single',
    question: 'I2C 标准模式（Standard Mode）的通信速率最高为（ ）',
    options: ['100 kbit/s', '1 Mbit/s', '400 kbit/s（快模式）', '10 Mbit/s'],
    answer: 'A',
    explanation: 'I2C 速率等级：标准模式 100kbit/s、快模式 400kbit/s、高速模式 3.4Mbit/s。标准模式下最高 100k。'
  },
  {
    id: 'spi-i2c-12',
    category: 'SPI 与 I2C',
    type: 'single',
    question: 'SPI 主从机数据交换的特点是（ ）',
    options: [
      '每次传输主从同时收发一个字节（全双工）',
      '主机只发不收',
      '从机只发不收',
      '数据按位分时传输（半双工）'
    ],
    answer: 'A',
    explanation: 'SPI 是全双工：主机发送一字节的同时从机也在发送，双方移位寄存器交换数据，所以"发送即接收"。'
  },
  {
    id: 'spi-i2c-13',
    category: 'SPI 与 I2C',
    type: 'judge',
    question: 'I2C 的 SDA/SCL 使用内部开漏输出，通常还需要在外部加上拉电阻才能正常工作。',
    answer: '对',
    explanation: 'I2C 引脚是开漏，内部没有上拉（或上拉很弱），必须在 SCL/SDA 上接外部上拉电阻（如 4.7kΩ）才能产生高电平。'
  },
  {
    id: 'spi-i2c-14',
    category: 'SPI 与 I2C',
    type: 'blank',
    question: 'SPI 四线中的从机片选信号是 ___（填三个字母）。',
    answer: ['nss', 'cs'],
    explanation: 'NSS（Slave Select）片选信号，低电平选中从机；也可写作 CS（Chip Select）。'
  },
  {
    id: 'spi-i2c-15',
    category: 'SPI 与 I2C',
    type: 'single',
    question: 'I2C 通信中，应答信号 ACK 由谁发出（ ）',
    options: [
      '每字节接收方（从机或主机）发出 ACK 表示收到',
      '发送方自己发 ACK',
      'SCL 硬件自动产生',
      '不需要 ACK'
    ],
    answer: 'A',
    explanation: '每收到一字节，接收方在第 9 个时钟周期拉低 SDA 发送 ACK；若接收方不应答（NACK），发送方应停止或重试。'
  },

  // ============ ADC 与 DMA（30 题） ============
  {
    id: 'adc-01',
    category: 'ADC 与 DMA',
    type: 'single',
    question: 'STM32F103 内置的 ADC 是（ ）位逐次逼近型 ADC。',
    options: ['8', '10', '12', '16'],
    answer: 'C',
    explanation: 'STM32F1/F4 的 ADC 均为 12 位逐次逼近型（SAR），F1 的 ADC 时钟最高约 14MHz，最快转换时间约 1us。'
  },
  {
    id: 'adc-02',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '关于 DMA（直接存储器访问），下列说法正确的是（ ）',
    options: [
      'DMA 传输由硬件完成，但需要 CPU 先配置源地址、目的地址、数据长度、方向等参数',
      'DMA 只能在内存与内存之间传输',
      'DMA 传输过程中 CPU 被完全占用',
      'DMA 只能配合 ADC 使用'
    ],
    answer: 'A',
    explanation: 'DMA 控制器配置好源地址、目的地址、数据长度、传输方向后，由硬件自动搬运数据，完成后可触发中断，几乎不占用 CPU。'
  },
  {
    id: 'adc-03',
    category: 'ADC 与 DMA',
    type: 'program',
    question: '阅读下列代码（HAL 库），指出其中最主要的问题：',
    code: `// 目标：连续采集 ADC1 通道（PA1）的电压，结果存入变量 adc_value
uint16_t adc_value;

HAL_ADC_Start(&hadc1);                    // 启动转换
HAL_ADC_PollForConversion(&hadc1, 100);   // 等待转换完成
adc_value = HAL_ADC_GetValue(&hadc1);     // 读取结果
while (1);`,
    options: [
      '代码只执行了一次 ADC 转换，并没有实现"连续采集"',
      'ADC 使用前不需要初始化',
      '读取结果之前没有等待转换完成',
      '代码没有问题'
    ],
    answer: 'A',
    explanation: 'HAL_ADC_Start + PollForConversion + GetValue 完成的是"单次转换"。要实现连续采集，应使用 HAL_ADC_Start_DMA 配合 DMA 循环模式，或开启连续转换模式后持续读取。'
  },
  {
    id: 'adc-04',
    category: 'ADC 与 DMA',
    type: 'judge',
    question: 'DMA 的循环（Circular）模式常用于 ADC 连续采样，把转换结果持续搬运到内存缓冲区。',
    answer: '对',
    explanation: 'DMA 循环模式在传输完成后自动重置传输计数器并继续新一轮传输，非常适合 ADC 连续采样、串口不定长接收等持续数据流场景。'
  },
  {
    id: 'adc-05',
    category: 'ADC 与 DMA',
    type: 'blank',
    question: 'STM32F103 有 DMA1 和 DMA2 两个控制器，总共 ___ 个通道（填数字）。',
    answer: ['12'],
    explanation: 'F1 的 DMA1 有 7 个通道、DMA2 有 5 个通道，共 12 个通道。F4 系列改为 DMA1/DMA2 各 8 个数据流（Stream）。'
  },
  {
    id: 'adc-06',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '12 位 ADC 的满量程档位数量是（ ）',
    options: ['4096', '1024', '256', '65536'],
    answer: 'A',
    explanation: '12 位 ADC 转换结果范围 0~4095，共 2^12 = 4096 档。'
  },
  {
    id: 'adc-07',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '参考电压 VREF = 3.3V 时，12 位 ADC 每档（LSB）对应的电压约为（ ）',
    options: ['0.8mV', '0.08V', '8mV', '3.3mV'],
    answer: 'A',
    explanation: 'LSB = VREF / 4096 = 3.3V / 4096 ≈ 0.806mV，即约 0.8mV/档。'
  },
  {
    id: 'adc-08',
    category: 'ADC 与 DMA',
    type: 'single',
    question: 'ADC 的采样时间越长，通常（ ）',
    options: [
      '转换结果越稳定/精度越高，但转换速度越慢',
      '转换速度越快',
      '精度越低',
      '功耗越低'
    ],
    answer: 'A',
    explanation: '采样时间决定采样电容充电时间，采样时间太短会采不准（尤其高阻抗信号源），但加长采样会降低转换速率，需权衡。'
  },
  {
    id: 'adc-09',
    category: 'ADC 与 DMA',
    type: 'single',
    question: 'F1 的 ADC 有规则组和注入组，其中规则组（Regular Group）最多可以（ ）',
    options: [
      '按顺序转换最多 16 个通道',
      '只转换 1 个通道',
      '同时转换所有引脚',
      '只在外部触发时工作'
    ],
    answer: 'A',
    explanation: '规则组最多配置 16 个通道按序列顺序转换，结果存到同一个数据寄存器 DR；注入组用于优先级更高的突发转换。'
  },
  {
    id: 'adc-10',
    category: 'ADC 与 DMA',
    type: 'single',
    question: 'ADC 连续转换模式（Continuous Conv Mode）的特点是（ ）',
    options: [
      '转换完一个通道后立即开始下一个，循环不停',
      '每次转换都需要软件重新触发',
      '只能用于注入组',
      '转换结果一定通过 DMA 输出'
    ],
    answer: 'A',
    explanation: '连续转换模式下转换完成即自动开始下一次转换，无需重复触发；配合 DMA 循环搬移可无缝采样。'
  },
  {
    id: 'adc-11',
    category: 'ADC 与 DMA',
    type: 'judge',
    question: 'F1 中，规则组转换完成后结果存放在 ADC 数据寄存器 DR 中。',
    answer: '对',
    explanation: '规则组所有通道的结果都写到同一个 DR（16 位寄存器，低 12 位有效），所以多通道时必须及时读取或配合 DMA 防止覆盖。'
  },
  {
    id: 'adc-12',
    category: 'ADC 与 DMA',
    type: 'judge',
    question: 'DMA 一次传输完成后可以触发中断通知 CPU 处理数据。',
    answer: '对',
    explanation: 'DMA 支持传输完成、半传输、传输错误等中断标志，常用"完成中断"在数据就绪后处理。'
  },
  {
    id: 'adc-13',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '配置一次 DMA 传输需要指定的三要素是（ ）',
    options: [
      '源地址、目的地址、传输数据量（长度）',
      '源地址、目的地址、中断优先级',
      '数据方向、DMA 通道、时钟频率',
      '源地址、长度、波特率'
    ],
    answer: 'A',
    explanation: 'DMA 传输三要素：从哪搬（源地址）、搬到哪（目的地址）、搬多少（数据长度），再加上方向、数据宽度等参数。'
  },
  {
    id: 'adc-14',
    category: 'ADC 与 DMA',
    type: 'single',
    question: 'ADC 连续采样配合 DMA，数据传输方向是（ ）',
    options: ['外设（ADC）到内存', '内存到外设', '内存到内存', '外设到外设'],
    answer: 'A',
    explanation: 'ADC 采样结果从外设数据寄存器搬到内存缓冲区（DMA 外设→内存方向），CPU 只需在需要时处理缓冲区数据。'
  },
  {
    id: 'adc-15',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '下列关于 DMA 循环模式的描述，正确的是（ ）',
    options: [
      '传输完成后自动从初始地址重新开始，缓冲区被反复填充（覆盖）',
      '只传输一次就停止',
      '每次传输都需要软件重新启动 DMA',
      '循环模式只能用于内存到内存'
    ],
    answer: 'A',
    explanation: '循环模式在传输完成后自动重置计数器并重新开始，缓冲区数据会被不断刷新（旧数据被覆盖），适合 ADC 连续采样等场景。'
  },
  {
    id: 'adc-16',
    category: 'ADC 与 DMA',
    type: 'blank',
    question: 'ADC 单次转换完成后，EOC 标志（转换结束）会被置位；清除方式通常是读 ___ 寄存器（填两个字母）。',
    answer: ['dr'],
    explanation: '读 ADC_DR 数据寄存器会自动清除 EOC 标志；软件也可用 ADC_ClearFlag 清除。'
  },
  {
    id: 'adc-17',
    category: 'ADC 与 DMA',
    type: 'single',
    question: 'F1 中，DMA 的内存到内存（M2M）传输只有哪个控制器支持（ ）',
    options: ['DMA2', 'DMA1', '两者都支持', '两者都不支持'],
    answer: 'A',
    explanation: 'F1 只有 DMA2 支持内存到内存模式（且通道 5 常用于内存间拷贝）；DMA1 只支持外设↔内存。'
  },
  {
    id: 'adc-18',
    category: 'ADC 与 DMA',
    type: 'judge',
    question: 'DMA 搬运数据期间几乎不占用 CPU 时间，CPU 可以继续执行其他指令。',
    answer: '对',
    explanation: 'DMA 是独立于 CPU 的总线控制器（与 CPU 分时占用总线），配置完成后硬件自动搬运，仅在总线冲突时短暂等待。'
  },
  {
    id: 'adc-19',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '多路 ADC 连续采样最推荐的实现方式是（ ）',
    options: [
      'ADC 多通道序列 + DMA 循环搬移结果到缓冲区',
      '每个通道单独轮询读取',
      '只用一个通道轮流接外部开关',
      '用定时器每次只采一路'
    ],
    answer: 'A',
    explanation: '规则组配置多通道序列，DMA 把每次转换结果按顺序搬进缓冲区，主程序按通道索引读取，效率高且不易丢数据。'
  },
  {
    id: 'adc-20',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '运行中重新配置 DMA 传输参数前，正确的做法是（ ）',
    options: [
      '先禁止 DMA（DMA_Cmd 关闭），配置完成后再使能',
      '直接修改寄存器即可',
      '重启单片机',
      '关闭 ADC'
    ],
    answer: 'A',
    explanation: 'DMA 使能期间修改关键参数（地址、长度）可能无效或出错，标准流程：DMA_Cmd(DISABLE) → 配置 → DMA_Cmd(ENABLE)。'
  },
  {
    id: 'adc-21',
    category: 'ADC 与 DMA',
    type: 'judge',
    question: 'F1 的 ADC 时钟不能超过约 14MHz，否则转换精度会下降。',
    answer: '对',
    explanation: 'ADC 时钟由 APB2 分频得到（如 72MHz/6=12MHz），超过规格上限会导致逐次逼近时间不足、精度变差。'
  },
  {
    id: 'adc-22',
    category: 'ADC 与 DMA',
    type: 'single',
    question: 'DMA 可以产生的中断类型不包括（ ）',
    options: ['传输完成中断', '半传输中断', '传输错误中断', '波特率溢出中断'],
    answer: 'D',
    explanation: 'DMA 有传输完成（TC）、半传输（HT）、传输错误（TE）等中断标志；"波特率溢出"是串口的概念，与 DMA 无关。'
  },
  {
    id: 'adc-23',
    category: 'ADC 与 DMA',
    type: 'blank',
    question: '12 位 ADC 满量程为 2^12 = ___（填数字）。',
    answer: ['4096'],
    explanation: '2^12 = 4096，转换结果范围 0~4095。'
  },
  {
    id: 'adc-24',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '信号源输出阻抗较高时，为了采样准确，应（ ）',
    options: [
      '适当增加 ADC 采样时间',
      '减小采样时间',
      '降低参考电压',
      '改用 8 位分辨率'
    ],
    answer: 'A',
    explanation: '高阻抗信号源给采样电容充电慢，需要更长的采样时间（或加缓冲器），否则采样值偏小/不稳。'
  },
  {
    id: 'adc-25',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '非循环模式下，DMA 传输完成后（ ）',
    options: [
      '自动停止并置传输完成标志，需重新配置/使能才能再次传输',
      '自动从头开始下一轮',
      '触发系统复位',
      'DMA 通道被禁用无法再用'
    ],
    answer: 'A',
    explanation: '普通（非循环）模式传输完指定长度后 DMA 停止，置 TC 标志；再次传输需重新使能（重置计数器）。'
  },
  {
    id: 'adc-26',
    category: 'ADC 与 DMA',
    type: 'judge',
    question: 'F1 中 DMA 通道与具体外设请求的对应关系是固定的（如 ADC1 使用 DMA1 的通道 1）。',
    answer: '对',
    explanation: 'F1 的 DMA 通道与外设请求一一映射（参考手册 DMA 请求映射表），选择通道时必须与外设匹配，例如 ADC1→DMA1_Channel1、USART1_TX→DMA1_Channel4。'
  },
  {
    id: 'adc-27',
    category: 'ADC 与 DMA',
    type: 'single',
    question: '在 F1 上用 DMA 在内存两个数组间拷贝数据，应使用（ ）',
    options: ['DMA2（支持内存到内存）', 'DMA1 任意通道', '不能实现', 'ADC 的 DMA 通道'],
    answer: 'A',
    explanation: '内存到内存模式只有 DMA2 支持（如 DMA2_Channel5），配置时 DMA_M2M 模式 + 源/目的均为内存地址。'
  },
  {
    id: 'adc-28',
    category: 'ADC 与 DMA',
    type: 'program',
    question: '阅读下列代码（标准库），指出其中最主要的问题：',
    code: `// 目标：用 DMA 把 ADC1 连续采样结果搬到缓冲区 adc_buf[64]
uint16_t adc_buf[64];

DMA_InitTypeDef d;
d.DMA_PeripheralBaseAddr = (uint32_t)&ADC1->DR;   // 源：ADC 数据寄存器
d.DMA_MemoryBaseAddr = (uint32_t)adc_buf;         // 目的：内存缓冲区
d.DMA_DIR = DMA_DIR_PeripheralSRC;
d.DMA_BufferSize = 64;
d.DMA_Mode = DMA_Mode_Circular;                   // 循环模式
DMA_Init(DMA1_Channel1, &d);
DMA_Cmd(DMA1_Channel1, ENABLE);
ADC_DMACmd(ADC1, ENABLE);
ADC_SoftwareStartConvCmd(ADC1, ENABLE);`,
    options: [
      '没有使能 DMA1 的时钟（RCC_AHBPeriphClockCmd），DMA 实际不工作',
      'DMA 通道选择错误',
      '缓冲区太小',
      '代码没有问题'
    ],
    answer: 'A',
    explanation: 'DMA 挂在 AHB 总线上，必须先使能 RCC_AHBPeriph_DMA1 时钟，否则配置无效、传输不启动。使能外设时钟是 STM32 初始化最容易遗漏的一步。'
  },
  {
    id: 'adc-29',
    category: 'ADC 与 DMA',
    type: 'judge',
    question: 'F1 的双 ADC（ADC1/ADC2）可以配置为同步采样模式，同时采样同一通道。',
    answer: '对',
    explanation: 'F1 的 ADC1 和 ADC2 可组成双 ADC 模式（如同步采样），适合需要同一时刻两路采样的应用（如三相电检测）。'
  },
  {
    id: 'adc-30',
    category: 'ADC 与 DMA',
    type: 'single',
    question: 'DMA 方向"内存到外设"的典型应用是（ ）',
    options: [
      '串口发送缓冲区数据到 USART DR',
      'ADC 采样结果存入内存',
      '内存拷贝',
      '读取按键状态'
    ],
    answer: 'A',
    explanation: '内存→外设：把内存中的数据自动发送到外设（如 USART 发送、DAC 输出），传输完成中断通知 CPU，发送大块数据不占用 CPU。'
  }
];
